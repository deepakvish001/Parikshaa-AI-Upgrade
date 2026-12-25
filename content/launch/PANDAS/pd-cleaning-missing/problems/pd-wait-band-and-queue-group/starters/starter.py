import sys
import pandas as pd


def label_waits(wait, a, b, k):
    # two lists: words and group numbers
    return ["short"] * len(wait), [1] * len(wait)


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n, a, b, k = next(data), next(data), next(data), next(data)
        wait = pd.Series([next(data) for _ in range(n)])
        words, groups = label_waits(wait, a, b, k)
        print(" ".join(f"{w}:{g}" for w, g in zip(words, groups)))


main()
