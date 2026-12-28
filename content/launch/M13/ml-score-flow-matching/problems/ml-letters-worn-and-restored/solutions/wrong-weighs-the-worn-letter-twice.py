import sys
import numpy as np


def step_back(kind, betas, t, clean, worn, scores):
    n, K = scores.shape
    hit = np.full((K, K), 1 / K)
    if kind == "blank":
        hit = np.zeros((K, K))
        hit[:, -1] = 1
    b = betas[:, None, None]
    step = (1 - b) * np.eye(K) + b * hit
    reach = [np.eye(K)]
    for table in step:
        reach.append(reach[-1] @ table)
    reach = np.array(reach)

    # joint[k, i, j]: from clean i to j in t - 1 steps, then to the worn code
    last = step[t - 1, :, worn]
    joint = reach[t - 1] * last[:, None, :]
    total = joint.sum(axis=2, keepdims=True)
    possible = total[:, :, 0] > 0
    if kind == "blank":
        possible[:, -1] = False

    with np.errstate(divide="ignore", invalid="ignore"):
        log_q = np.where(possible[:, :, None], np.log(joint) - np.log(total), -np.inf)
    kept = np.where(possible, scores, -np.inf)
    kept = kept - kept.max(axis=1, keepdims=True)
    log_pi = kept - np.log(np.exp(kept).sum(axis=1, keepdims=True))

    with np.errstate(divide="ignore"):
        log_pi = log_pi + np.log(total[:, :, 0])
    log_pi = log_pi - np.log(np.exp(log_pi).sum(axis=1, keepdims=True))
    terms = log_pi[:, :, None] + log_q
    high = terms.max(axis=1, keepdims=True)
    high = np.where(np.isfinite(high), high, 0)
    with np.errstate(divide="ignore"):
        log_p = high[:, 0] + np.log(np.exp(terms - high).sum(axis=1))

    log_true = log_q[np.arange(n), clean]
    seen = log_true > -np.inf
    gap = np.where(seen, log_true, 0) - np.where(seen, log_p, 0)
    loss = (np.exp(log_true) * gap).sum(axis=1)
    return np.exp(log_p), loss


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        kind, K, T, n = lines[at].split()
        n = int(n)
        betas = np.array(lines[at + 1].split(), dtype=np.float64)
        rows = np.array([s.split() for s in lines[at + 2:at + 2 + n]], dtype=np.float64)
        at += 2 + n
        t, clean, worn = rows[:, :3].astype(np.int64).T
        p, loss = step_back(kind, betas, t, clean, worn, rows[:, 3:])
        for row, one in zip(p, loss):
            print(" ".join("%.6f" % v for v in row) + " %.6f" % one)


main()
