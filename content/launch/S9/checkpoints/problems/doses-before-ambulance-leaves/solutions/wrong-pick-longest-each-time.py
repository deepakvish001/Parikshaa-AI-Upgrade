import sys


def latest_start(D, mix, rest):
    # Return the latest minute to start mixing so that every dose is ready by minute D, or -1.
    left = list(range(len(mix)))
    order = []
    while left:
        best = 0
        for at in range(1, len(left)):
            if rest[left[at]] > rest[left[best]]:
                best = at
        order.append(left[best])
        left[best] = left[-1]
        left.pop()
    busy = 0
    need = 0
    for i in order:
        busy += mix[i]  # viz: mixing
        need = max(need, busy + rest[i])  # viz: ready
    return D - need if D >= need else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    print(latest_start(D, data[2:2 + n], data[2 + n:]))


main()
