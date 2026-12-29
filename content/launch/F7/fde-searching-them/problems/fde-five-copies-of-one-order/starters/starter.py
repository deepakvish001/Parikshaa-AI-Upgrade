import json


def words(text):
    """The words of a text in small letters, without the marks around them."""
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def varied(hits, k, per, same):
    # TODO: which hits are shown, and which are copies of them
    return [{"id": h["id"], "also": []} for h in hits[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(varied(case["hits"], case["k"], case["per"], case["same"]), sort_keys=True))


main()
