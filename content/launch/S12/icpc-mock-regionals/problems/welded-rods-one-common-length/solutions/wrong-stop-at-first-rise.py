import sys


def best_length(a, c):
    # Return (smallest total cost, smallest L with that cost).
    top = max(a)
    longer = [0] * top
    for x in a:
        longer[x - 1] += 1
    for v in range(top - 2, -1, -1):
        longer[v] += longer[v + 1]
    total = sum(a)
    best, length = None, 0
    for L in range(1, top + 1):
        pieces = sum(longer[0::L])
        cost = (L + c) * pieces - total
        if best is None or cost < best:
            best, length = cost, L
        elif cost > best:
            break
    return best, length


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_length(data[2:], data[1]))


main()
