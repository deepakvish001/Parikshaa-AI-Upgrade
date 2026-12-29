import json


def words(text):
    """The words of a text in small letters, without the marks around them."""
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def varied(hits, k, per, same):
    shown = []  # (its set of words, its scheme, its line of the answer)

    def walk(some, share):
        waiting = []
        for h in some:
            if len(shown) == k:
                break
            bag = set(words(h["text"]))
            for other, _, line in shown:
                common = len(bag & other)
                if 100 * common >= same * (len(bag) + len(other) - common):
                    line["also"].append(h["id"])
                    break
            else:
                if sum(scheme == h["scheme"] for _, scheme, _ in shown) >= share:
                    waiting.append(h)
                else:
                    shown.append((bag, h["scheme"], {"id": h["id"], "also": []}))
        return waiting

    for h in walk(hits, per):
        if len(shown) < k:
            shown.append((set(), h["scheme"], {"id": h["id"], "also": []}))
    return [line for _, _, line in shown]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(varied(case["hits"], case["k"], case["per"], case["same"]), sort_keys=True))


main()
