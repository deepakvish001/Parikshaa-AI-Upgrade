import sys


def worst(h, eta, k):
    return max(x / 2 * abs(1 - eta * x) ** (2 * k) for x in h)


def count(h, eta, eps):
    if any(eta * x > 2 for x in h):
        return -1
    if any(eta * x == 2 and x / 2 > eps for x in h):
        return -1
    loss = [x / 2 for x in h]
    k = 0
    while max(loss) > eps:
        loss = [v * (1 - eta * x) ** 2 for v, x in zip(loss, h)]
        k += 1
    return k


def best(h, eps):
    if max(h) / 2 <= eps:
        return 0
    k = 1
    while True:
        lo, hi = 0.0, 2 / max(h)
        for _ in range(110):
            one, two = lo + (hi - lo) / 3, hi - (hi - lo) / 3
            if worst(h, one, k) <= worst(h, two, k):
                hi = two
            else:
                lo = one
        if worst(h, (lo + hi) / 2, k) <= eps:
            return k
        k += 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        h = [float(x) for x in data[at:at + n]]
        at += n
        etas = [float(x) for x in data[at:at + q]]
        at += q
        print(best(h, eps))
        print(*(count(h, e, eps) for e in etas))


main()
