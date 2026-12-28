import sys
import numpy as np
ORDERS = np.arange(2, 65)
K = np.arange(65)
LOG_FACT = np.concatenate(([0.0], np.cumsum(np.log(np.arange(1, 65)))))
LEFT = ORDERS[:, None] - K[None, :]
# log of the binomial number, minus infinity where k is above the order
LOG_COMB = np.where(LEFT >= 0, LOG_FACT[ORDERS][:, None] - LOG_FACT[K][None, :] - LOG_FACT[np.abs(LEFT)], -np.inf)


def noisy_step(theta, grads, C, sigma, u, B, lr):
    size = np.sqrt((grads ** 2).sum(axis=1))
    cut = np.where(size > C, C / np.maximum(size, C), 1.0)
    return theta - lr / B * (cut @ grads + sigma * C * u)


def epsilon(q, sigma, T, delta):
    if q == 1:
        rho = ORDERS / (2 * sigma ** 2)
    else:
        logs = LOG_COMB + LEFT * np.log1p(-q) + K * np.log(q) + (K * K - K) / (2 * sigma ** 2)
        top = logs.max(axis=1)
        rho = (top + np.log(np.exp(logs - top[:, None]).sum(axis=1))) / (ORDERS - 1)
    i = int(np.argmin(rho + np.log(1 / delta) / (ORDERS - 1)))
    return float(T * rho[i] + np.log(1 / delta) / (ORDERS[i] - 1))


def audit(rows, delta):
    right = [epsilon(B / N, sigma, E * N // B, delta) for N, B, sigma, E, _ in rows]
    odd = int(np.argmax([abs(e - row[4]) for e, row in zip(right, rows)]))
    N, B, _, E, printed = rows[odd]
    low, high = 0.3, 60.0
    for _ in range(60):
        mid = (low + high) / 2
        if epsilon(B / N, mid, E * N // B, delta) > printed:
            low = mid
        else:
            high = mid
    return right, odd + 1, high


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        p, m, B = (int(v) for v in data[at:at + 3])
        C, sigma, lr = (float(v) for v in data[at + 3:at + 6])
        at += 6
        theta = np.array(data[at:at + p], dtype=np.float64)
        u = np.array(data[at + p:at + 2 * p], dtype=np.float64)
        at += 2 * p
        grads = np.array(data[at:at + m * p], dtype=np.float64).reshape(m, p)
        at += m * p
        new = noisy_step(theta, grads, C, sigma, u, B, lr)
        count, delta = int(data[at]), float(data[at + 1])
        at += 2
        rows = []
        for _ in range(count):
            a = data[at:at + 5]
            rows.append((int(a[0]), int(a[1]), float(a[2]), int(a[3]), float(a[4])))
            at += 5
        right, odd, need = audit(rows, delta)
        out.append(" ".join("%.8f" % v for v in new))
        out.append(" ".join("%.8f" % v for v in right))
        out.append("%d %.8f" % (odd, need))
    print("\n".join(out))


main()
