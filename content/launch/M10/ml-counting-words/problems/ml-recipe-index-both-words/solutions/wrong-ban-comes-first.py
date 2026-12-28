import sys
import numpy as np


def search_recipes(recipes, n_words, questions):
    lists = [[] for _ in range(n_words)]
    for d, page in enumerate(recipes):
        for w in np.unique(page).tolist():
            lists[w].append(d)
    lists = [np.array(x, dtype=np.int64) for x in lists]

    def inside(left, w):
        return np.isin(left, lists[w], assume_unique=True)

    answers = []
    for need, ban in questions:
        order = sorted(set(need.tolist()), key=lambda w: (len(lists[w]), w))
        left = lists[order[0]]
        looks = 0
        if ban >= 0:
            left = left[~inside(left, ban)]
        for w in order[1:]:
            looks += len(left)
            left = left[inside(left, w)]
        if ban >= 0:
            left = left[~inside(left, ban)]
        answers.append((left, looks))
    return answers


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, n_words, q = map(int, rows[at].split())
        at += 1
        recipes = [np.array(rows[at + i].split()[1:], dtype=np.int64) for i in range(n)]
        at += n
        questions = []
        for i in range(q):
            parts = [int(x) for x in rows[at + i].split()]
            questions.append((np.array(parts[2:], dtype=np.int64), parts[0]))
        at += q
        for found, looks in search_recipes(recipes, n_words, questions):
            print(" ".join(map(str, [int(looks), len(found)] + [int(d) for d in found])))


main()
