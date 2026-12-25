import sys


def release_day(n, cap, hours, before):
    # before holds pairs (a, b): a goes live before b. Features are 1..n.
    need = [0] * n
    for a, b in before:
        need[b - 1] |= 1 << (a - 1)
    items = [(i, 1 << i, need[i], hours[i]) for i in range(n)]
    far = (10**9, 0)
    best = [far] * (1 << n)
    best[0] = (0, 0)
    for mask in range(1 << n):
        if best[mask] is far:
            continue
        day, used = best[mask]
        room = cap[day % 7] - used
        for i, bit, req, h in items:
            if mask & bit or req & mask != req:
                continue
            if h <= room:
                state = (day, used + h)
            else:
                later = day + 1
                while cap[later % 7] == 0:
                    later += 1
                state = (later, h)
            if state < best[mask | bit]:  # viz: add
                best[mask | bit] = state
    return best[-1][0] + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cap = data[2:9]
    hours = data[9:9 + n]
    rest = data[9 + n:]
    before = [(rest[2 * j], rest[2 * j + 1]) for j in range(m)]
    print(release_day(n, cap, hours, before))


main()
