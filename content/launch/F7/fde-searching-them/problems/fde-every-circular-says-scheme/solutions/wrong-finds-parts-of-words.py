import json
from collections import Counter


def words(text):
    """The words of a text in small letters, without the marks around them."""
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def search(circulars, question, k):
    n = len(circulars)
    texts = [Counter(words(c["text"])) for c in circulars]
    subjects = [set(words(c["subject"])) for c in circulars]
    scores = [0] * n
    for w in set(words(question)):
        points = [min(3, circulars[i]["text"].lower().count(w)) + (2 if w in circulars[i]["subject"].lower() else 0) for i in range(n)]
        holders = sum(p > 0 for p in points)
        for i in range(n):
            if points[i]:
                scores[i] += n // holders * points[i]
    order = sorted((-scores[i], circulars[i]["id"]) for i in range(n) if scores[i])
    return [i for _, i in order[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(search(case["circulars"], case["question"], case["k"])))


main()
