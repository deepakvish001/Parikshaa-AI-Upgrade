import json


def search(parts, query, limit):
    def words(text):
        return "".join(c if c.isalnum() else " " for c in text.lower()).split()

    wanted, banned, models, most = [], set(), [], None
    for piece in query.lower().split():
        if piece.startswith("fits:"):
            models.append(piece[5:])
        elif piece.startswith("max:"):
            rupees = int(piece[4:])
            most = rupees if most is None else min(most, rupees)
        elif piece.startswith("-"):
            banned.update(words(piece))
        else:
            wanted += words(piece)

    def points(word, name, note):
        if word in name:
            return 3
        if any(w.startswith(word) for w in name):
            return 2
        return 1 if any(w.startswith(word) for w in note) else 0

    found = []
    for part in parts:
        name, note = words(part["name"]), words(part["note"])
        fits = {m.lower() for m in part["fits"]}
        if most is not None and part["price"] > most * 100:
            continue
        if not fits.issuperset(models) or any(w.startswith(b) for b in banned for w in name + note):
            continue
        got = [points(w, name, note) for w in wanted]
        if 0 not in got:
            found.append((-sum(got), part["price"], part["code"]))
    found.sort()
    return {"found": len(found), "codes": [code for _, _, code in found[:limit]]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answers = [search(case["parts"], q, case["limit"]) for q in case["queries"]]
        print(json.dumps(answers, sort_keys=True))


main()
