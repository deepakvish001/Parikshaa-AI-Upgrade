import sys


def total_wages(aim, step, questions):
    # aim and step are 0-indexed lists, questions is a list of (l, r) with days from 1. Return the answers.
    n = len(aim)
    size = n + 1
    now = [0] * (size + 1)    # tree over the differences of courage
    past = [0] * (size + 1)   # the same changes, times the day of the change
    diff = [0] * (n + 3)
    link = list(range(n + 3))
    high = 1
    while high * 2 <= size:
        high *= 2
    jumps = []
    while high:
        jumps.append(high)
        high //= 2

    def wages(i, day):
        value = old = 0
        while i:
            value += now[i]
            old += past[i]
            i &= i - 1
        return value * (day + 1) - old

    leaving = [[] for _ in range(n + 1)]
    for j, (l, r) in enumerate(questions):
        leaving[r].append((l, j))
    answer = [0] * len(questions)
    for day in range(1, n + 1):
        a, s = aim[day - 1], step[day - 1]
        # front = recruits with courage above a + s
        limit = a + s
        front = have = 0
        for jump in jumps:
            p = front + jump
            if p <= day and have + now[p] > limit:
                front = p
                have += now[p]
        # middle = recruits with courage from a - s to a + s
        limit = a - s
        middle, seen = day, 0
        if limit > 0:
            middle = 0
            for jump in jumps:
                p = middle + jump
                if p <= day and seen + now[p] >= limit:
                    middle = p
                    seen += now[p]
        changes = []
        if front:
            changes.append((1, -s))
            have -= s
        if middle > front:
            changes.append((front + 1, a - have - diff[front + 1]))
            i = front + 2
            while True:
                while link[i] != i:
                    link[i] = link[link[i]]
                    i = link[i]
                if i > middle:
                    break
                if diff[i]:
                    changes.append((i, -diff[i]))
                link[i] = i + 1
            if middle < day:
                changes.append((middle + 1, seen + s - a))
                changes.append((day + 1, -s))
            else:
                changes.append((day + 1, -a))
        else:
            changes.append((front + 1, 2 * s if front else s))
            changes.append((day + 1, -s))
        for i, d in changes:
            diff[i] += d
            w = d * day
            while i <= size:
                now[i] += d
                past[i] += w
                i += i & -i
        for l, j in leaving[day]:
            answer[j] = wages(l, day)  # viz: leave
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + 2 * n:]
    print(*total_wages(data[2:2 + n], data[2 + n:2 + 2 * n], list(zip(rest[::2], rest[1::2]))), sep="\n")


main()
