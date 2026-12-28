import sys


def planned(base, warm, every, gamma, epoch):
    if epoch < warm:
        return base * (epoch + 1) / warm
    rate = base
    for _ in range((epoch - warm) // every):
        rate *= gamma
    return rate


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, size, epochs = (int(next(data)) for _ in range(4))
        base, warm, every, gamma = float(next(data)), int(next(data)), int(next(data)), float(next(data))
        w = [float(next(data)) for _ in range(d)]
        days = [[float(next(data)) for _ in range(d + 1)] for _ in range(n)]
        used = []
        for epoch in range(epochs):
            r = planned(base, warm, every, gamma, epoch)
            for start in range(0, n, size):
                batch = days[start:start + size]
                g = [0.0] * d
                for day in batch:
                    e = sum(a * c for a, c in zip(day, w)) - day[d]
                    for j in range(d):
                        g[j] += 2 * e * day[j] / len(batch)
                w = [c - r * s for c, s in zip(w, g)]
                used.append(r)
        print(" ".join("%.8f" % v for v in w))
        print(" ".join("%.8f" % v for v in used))


main()
