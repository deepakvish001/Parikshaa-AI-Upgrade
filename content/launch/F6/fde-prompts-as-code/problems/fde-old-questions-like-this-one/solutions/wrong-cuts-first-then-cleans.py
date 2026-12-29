import json

LITTLE = {"the", "a", "is", "are", "for", "of", "in", "we", "you", "do", "and", "to", "ka", "hai", "kya"}


def words(text):
    """The set of words that count, in small letters."""
    plain = "".join(c if c.isalnum() else " " for c in text.lower())
    return {w for w in plain.split() if w not in LITTLE}


def pick(question, library, k, per_kind):
    asked = words(question)
    ranked = []
    for old in library:
        have = words(old["text"])
        both = len(asked & have)
        if both:
            ranked.append((-both / len(asked | have), -old["day"], old["id"], old["kind"], have))
    ranked.sort(key=lambda r: r[:3])
    ranked = ranked[:k]
    taken, seen, count = [], [], {}
    for _, _, number, kind, have in ranked:
        if len(taken) == k:
            break
        if have in seen or count.get(kind, 0) == per_kind:
            continue
        taken.append(number)
        seen.append(have)
        count[kind] = count.get(kind, 0) + 1
    return taken[::-1]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(pick(case["question"], case["library"], case["k"], case["per_kind"])))


main()
