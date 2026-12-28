import sys
import numpy as np


def repair_table(table, policy):
    policy = np.array(policy)
    left = ~np.isnan(table[:, policy == "drop"]).any(axis=1)
    out = table[left]
    gap = np.isnan(out)
    for j, word in enumerate(policy):
        here = table[~np.isnan(table[:, j]), j]
        fill = 0.0
        if word == "mean" and len(here) > 0:
            fill = here.mean()
        if word == "median" and len(here) > 0:
            fill = np.median(here)
        out[gap[:, j], j] = fill
    return np.hstack([out, gap[:, policy == "flag"].astype(np.float64)])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        policy = data[at:at + c]
        at += c
        table = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        result = repair_table(table, policy)
        print(result.shape[0], result.shape[1])
        for row in result.tolist():
            print(" ".join("%.6f" % x for x in row))


main()
