import sys


RACKS = []
used_calls = 0


def ask(i, j):
    global used_calls
    used_calls += 1
    if used_calls > 2500:
        print("Too many questions")
        sys.exit(0)
    if not (1 <= i <= len(RACKS) and 1 <= j <= len(RACKS[i - 1])):
        print("No such tag")
        sys.exit(0)
    return RACKS[i - 1][j - 1]


def find_price(m, k, size):
    # Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i.
    start = [0] * m
    seen = [(-1, 0)] * m
    step = 1 << 20
    while True:
        live = [i for i in range(m) if start[i] < size[i]]
        share = max(1, k // len(live))
        while step > share:
            step //= 2
        best, chosen, last = 0, -1, 0
        for i in live:
            j = min(start[i] + step, size[i]) - 1
            if seen[i][0] != j:
                seen[i] = (j, ask(i + 1, j + 1))
            if chosen < 0 or seen[i][1] > best:
                best, chosen, last = seen[i][1], i, j
        gone = last - start[chosen] + 1
        if gone >= k:
            return best
        k -= gone  # viz: drop
        start[chosen] = last + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[0], data[1]
    at = 2
    for _ in range(m):
        size = data[at]
        RACKS.append(data[at + 1:at + 1 + size])
        at += 1 + size
    print(find_price(m, k, [len(r) for r in RACKS]))


main()
