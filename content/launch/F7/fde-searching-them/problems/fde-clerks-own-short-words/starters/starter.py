import json


def words(text):
    """The words of a text in small letters, without the marks around them."""
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def search(circulars, groups, skip, question, k):
    # TODO: the things of the question, then the score of each circular
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = search(case["circulars"], case["groups"], case["skip"], case["question"], case["k"])
        print(json.dumps(got))


main()
