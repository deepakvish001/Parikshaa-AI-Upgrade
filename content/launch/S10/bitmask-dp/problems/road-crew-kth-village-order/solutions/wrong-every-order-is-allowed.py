import sys


def kth_plan(n, tracks, k):
    # tracks is a list of (a, b). Return the list of villages of plan k, or [].
    near = [0] * n
    for a, b in tracks:
        near[a - 1] |= 1 << (b - 1)
        near[b - 1] |= 1 << (a - 1)
    size = 1 << n
    reach = [0] * size
    for mask in range(1, size):
        low = mask & -mask
        reach[mask] = reach[mask ^ low] | near[low.bit_length() - 1]
    ways = [0] * size
    ways[size - 1] = 1
    for mask in range(size - 3, 0, -2):
        rest = reach[mask] & ~mask
        total = 0
        while rest:
            bit = rest & -rest
            rest ^= bit
            total += ways[mask | bit]
        ways[mask] = total  # viz: ways
    if k > ways[1]:
        return []
    mask = 1
    plan = []
    while mask != size - 1:
        rest = reach[mask] & ~mask
        block = 1
        for i in range(2, n - len(plan) - 1):
            block *= i
        bit = rest & -rest
        while k > block and rest & (rest - 1):
            k -= block
            rest ^= bit
            bit = rest & -rest
        mask |= bit  # viz: pick
        plan.append(bit.bit_length())
    return plan


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    tracks = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    plan = kth_plan(n, tracks, k)
    if plan:
        print(*plan)
    else:
        print(-1)


main()
