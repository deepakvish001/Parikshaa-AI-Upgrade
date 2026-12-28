import sys
import numpy as np


def log_one_minus_exp(x):
    near = x > -np.log(2)
    out = np.empty(x.shape)
    out[near] = np.log(-np.expm1(x[near]))
    out[~near] = np.log1p(-np.exp(x[~near]))
    return out


def log_any_finishes(logs):
    top = logs.max()
    if top == -np.inf:
        return top
    with np.errstate(divide="ignore", under="ignore"):
        if top < -600:
            return top + np.log(np.exp(logs - top).sum())
        all_fail = log_one_minus_exp(logs).sum()
        return log_one_minus_exp(np.array([all_fail]))[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        logs = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        print("%.12e" % (log_any_finishes(logs) + 0.0))


main()
