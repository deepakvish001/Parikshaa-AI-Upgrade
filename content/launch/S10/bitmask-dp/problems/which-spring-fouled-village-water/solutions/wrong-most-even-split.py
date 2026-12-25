import sys


def cheapest_search(n, tests):
    # tests is a list of (a, b, mask). Return the smallest sure cost, or -1.
    far = 10**12
    cost = [far] * (1 << n)
    for left in range(1, 1 << n):
        best = 0 if left & (left - 1) == 0 else far
        if best:
            chosen = None
            for a, b, mask in tests:
                yes = left & mask
                if yes and yes != left:
                    key = (max(bin(yes).count("1"), bin(left ^ yes).count("1")), max(a, b))
                    if chosen is None or key < chosen[0]:
                        chosen = (key, max(a + cost[yes], b + cost[left ^ yes]))
            if chosen is not None:
                best = chosen[1]
        cost[left] = best  # viz: keep
    return -1 if cost[-1] >= far else cost[-1]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    tests = []
    for k in range(m):
        a, b, s = data[2 + 3 * k : 5 + 3 * k]
        tests.append((int(a), int(b), int(s[::-1], 2)))
    print(cheapest_search(n, tests))


main()
