import sys


def carry_planks(c, e):
    # Return (moves, list of (p, q, h)), or None if the counts e cannot be reached from c.
    have = [i + 1 for i, count in enumerate(c) for _ in range(count)]
    want = [i + 1 for i, count in enumerate(e) for _ in range(count)]
    if len(have) != len(want):
        return None
    running = 0
    for i, (p, q) in enumerate(zip(have, want)):
        running += q - p  # viz: sum
        if running < -10**18:
            return None
    if running:
        return None
    waiting, head = [], 0
    moves, plan = 0, []
    waiting = [[p, q - p] for p, q in zip(have, want) if q > p]
    for pos, goal in zip(have, want):
        need = pos - goal
        while need > 0:
            first = waiting[head]
            h = min(need, first[1])
            plan.append((first[0], pos, h))
            moves += h
            pos -= h
            need -= h
            first[0] += h
            first[1] -= h
            if first[1] == 0:
                head += 1
    return moves, plan
    for i, (pos, goal) in enumerate(zip(have, want)):
        if goal > pos:
            waiting.append([pos, goal - pos])
        need = pos - goal
        while need > 0:
            first = waiting[head]
            h = min(need, first[1])
            plan.append((first[0], pos, h))  # viz: pair
            moves += h
            pos -= h
            need -= h
            first[0] += h
            first[1] -= h
            if first[1] == 0:
                head += 1
    return moves, plan


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        c = data[at + 1:at + 1 + n]
        e = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        answer = carry_planks(c, e)
        if answer is None:
            print(-1)
            continue
        print(answer[0], len(answer[1]))
        for line in answer[1]:
            print(*line)


main()
