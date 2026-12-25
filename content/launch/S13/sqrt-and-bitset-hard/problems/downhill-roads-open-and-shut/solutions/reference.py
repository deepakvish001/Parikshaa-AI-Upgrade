import sys


def can_drive(n, roads, calls):
    # roads[i] = (a, b) is road i + 1; a call is (1, e) or (2, u, v). Return a list of True and False.
    block = 3000
    leaving = [[] for _ in range(n + 1)]
    for e, (a, b) in enumerate(roads):
        leaving[a].append((b, e))
    opened = [True] * len(roads)
    answers = []
    at = 0
    while at < len(calls):
        everyone = (1 << block) - 1
        when = [everyone if yes else 0 for yes in opened]
        reach = [0] * (n + 1)
        goals = []
        while at < len(calls) and len(goals) < block:
            call = calls[at]
            at += 1
            if call[0] == 1:
                e = call[1] - 1
                opened[e] = not opened[e]
                when[e] ^= everyone >> len(goals) << len(goals)
            else:
                reach[call[1]] |= 1 << len(goals)
                goals.append(call[2])
        for a in range(1, n + 1):
            here = reach[a]
            if here:
                for b, e in leaving[a]:
                    reach[b] |= here & when[e]  # viz: pass
        for i, goal in enumerate(goals):
            answers.append(reach[goal] >> i & 1 == 1)
    return answers


def main():
    rows = sys.stdin.buffer.read().split(b"\n")
    n, m, q = map(int, rows[0].split())
    roads = [tuple(map(int, row.split())) for row in rows[1:m + 1]]
    calls = [tuple(map(int, row.split())) for row in rows[m + 1:m + 1 + q]]
    print("\n".join("YES" if yes else "NO" for yes in can_drive(n, roads, calls)))


main()
