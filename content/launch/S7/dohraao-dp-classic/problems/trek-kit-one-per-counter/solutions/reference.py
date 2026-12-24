import sys


def choose_kit(B, counters):
    best = [0] + [-1] * B
    for items in counters:
        new = [-1] * (B + 1)
        for p, h in items:
            for s in range(p, B + 1):
                if best[s - p] >= 0 and best[s - p] + h > new[s]:
                    new[s] = best[s - p] + h
        best = new  # viz: counter
    return max(best)


def main():
    data = iter(map(int, sys.stdin.read().split()))
    c, B = next(data), next(data)
    counters = []
    for _ in range(c):
        k = next(data)
        counters.append([(next(data), next(data)) for _ in range(k)])
    print(choose_kit(B, counters))


main()
