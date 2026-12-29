import json
from collections import Counter


def words(text):
    """The words of a text in small letters, without the marks around them."""
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def search(circulars, question, k):
    # TODO: a weight for each word, a score for each circular
    return [c["id"] for c in circulars[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(search(case["circulars"], case["question"], case["k"])))


main()
