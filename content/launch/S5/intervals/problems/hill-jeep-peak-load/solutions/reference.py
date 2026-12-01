import sys


def peak_load(groups, L):
    # Difference array over the stretches 0..L-1 (stretch s runs from stop s to stop s + 1).
    # A group (c, a, b) rides on stretches a..b-1: +c at a, -c at b. At stop b it gets off
    # before anyone gets on, so stretch b no longer carries it.
    diff = [0] * (L + 1)
    for c, a, b in groups:
        diff[a] += c
        diff[b] -= c
    load = 0
    best, first, times = -1, -1, 0
    for s in range(L):
        load += diff[s]  # viz: stretch
        if load > best:
            best, first, times = load, s, 1
        elif load == best:
            times += 1
    return best, first, times


def main():
    data = sys.stdin.buffer.read().split()
    n, L = int(data[0]), int(data[1])
    groups = [(int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])) for k in range(n)]
    best, first, times = peak_load(groups, L)
    print(best, first, times)


main()
