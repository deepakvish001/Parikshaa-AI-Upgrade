import sys


def most_places(n, t, d):
    # Return the most places whose times add up to exactly t, or -1.
    left, seen = t, 0
    for x in sorted(d):
        if x <= left:
            left -= x
            seen += 1
    if n > 0:
        return seen if left == 0 else -1
    best = [-1] * (t + 1)
    best[0] = 0
    top = 0
    for x in d:
        for s in range(min(t, top + x), x - 1, -1):
            if best[s - x] >= 0 and best[s - x] + 1 > best[s]:
                best[s] = best[s - x] + 1
        top = min(t, top + x)  # viz: place
    return best[t]


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    print(most_places(n, t, [int(x) for x in data[2:]]))


main()
