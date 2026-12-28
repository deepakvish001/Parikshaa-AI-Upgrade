import sys
import numpy as np


def yesterday(today, start, days, betas):
    logs = np.concatenate(([0.0], np.cumsum(np.log1p(-betas))))
    # noise[t] is 1 minus the share left after day t, exact even when tiny
    noise = 1 - np.concatenate(([1.0], np.cumprod(1 - betas)))
    before, after = noise[:-1], noise[1:]
    of_start = np.exp(logs[:-1] / 2) * betas / after
    of_today = np.sqrt(1 - betas) * before / after
    var = betas * before / after
    safe = var.copy()
    safe[0] = var[1] if len(betas) > 1 else betas[0]
    i = days - 1
    mean = of_start[i][:, None] * start + of_today[i][:, None] * today
    return mean, var[i], np.log(safe)[i]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D, T = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        betas = np.array(data[at:at + T], dtype=np.float64)
        at += T
        block = np.array(data[at:at + N * (1 + 2 * D)], dtype=np.float64).reshape(N, 1 + 2 * D)
        at += N * (1 + 2 * D)
        days = block[:, 0].astype(np.int64)
        mean, var, log_var = yesterday(block[:, 1:1 + D].copy(), block[:, 1 + D:].copy(), days, betas)
        for i in range(N):
            print(" ".join("%.6f" % v for v in mean[i]))
            print("%.9e %.6f" % (var[i], log_var[i]))


main()
