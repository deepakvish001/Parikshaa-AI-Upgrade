import sys
from operator import add


def actor_days(n, rules, actors):
    size = 1 << n
    need = [0] * n
    for u, v in rules:
        need[v - 1] |= 1 << (u - 1)
    steps = [(1 << v, need[v]) for v in range(n)]
    reach = [0] * size
    reach[0] = 1
    for mask in range(size):
        ways = reach[mask]
        if ways:
            for bit, before in steps:
                if not mask & bit and mask & before == before:
                    reach[mask | bit] += ways  # viz: reach
    finish = [0] * size
    finish[-1] = 1
    through = [0] * size
    through[-1] = reach[-1]
    for mask in range(size - 2, -1, -1):
        if reach[mask]:
            total = 0
            for bit, before in steps:
                if not mask & bit and mask & before == before:
                    total += finish[mask | bit]
            finish[mask] = total
            through[mask] = reach[mask] * total
    inside = through[:]
    around = through[:]
    for v in range(n):
        half = 1 << v
        for low in range(0, size, 2 * half):
            mid, high = low + half, low + 2 * half
            inside[mid:high] = map(add, inside[mid:high], inside[low:mid])
            around[low:mid] = map(add, around[low:mid], around[mid:high])
    base = reach[-1] * (n + 2)
    result = []
    for scenes in actors:
        have = 0
        for s in scenes:
            have |= 1 << (s - 1)
        result.append(reach[-1] + sum(through[m] for m in range(size) if m & have and m & have != have))
    return result


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, r, q = data[:3]
    rules = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(r)]
    at = 3 + 2 * r
    actors = []
    for _ in range(q):
        k = data[at]
        actors.append(data[at + 1 : at + 1 + k])
        at += k + 1
    print("\n".join(map(str, actor_days(n, rules, actors))))


main()
