import sys
import numpy as np


def search_recipes(recipes, n_words, questions):
    pass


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
