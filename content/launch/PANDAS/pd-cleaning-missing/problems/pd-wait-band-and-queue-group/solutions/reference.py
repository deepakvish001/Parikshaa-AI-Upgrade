import sys
import pandas as pd


def label_waits(wait, a, b, k):
    words = pd.cut(wait, bins=[0, a, b, float("inf")], right=False, labels=["short", "medium", "long"])
    place = wait.rank(method="first")
    group = pd.qcut(place, k, labels=False) + 1
    return words.tolist(), [int(x) for x in group]


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n, a, b, k = next(data), next(data), next(data), next(data)
        wait = pd.Series([next(data) for _ in range(n)])
        words, groups = label_waits(wait, a, b, k)
        print(" ".join(f"{w}:{g}" for w, g in zip(words, groups)))


main()
