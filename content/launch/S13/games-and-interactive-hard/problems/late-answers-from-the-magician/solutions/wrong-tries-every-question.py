import sys
from functools import lru_cache


def main():
    sys.setrecursionlimit(10000)
    n, d, q, x = [int(v) for v in sys.stdin.read().split()]
    levels = [1] * (d + 1)
    while levels[-1] < n:
        levels.append(levels[-1] + levels[-1 - d])

    @lru_cache(None)
    def plan(size, waiting, left):
        # numbers 1..size are possible; returns a next question that always works, 0 if done, -1 if none
        if size == 1:
            return 0
        if left == 0:
            return -1
        m = 1
        while m <= size:
            if all(plan(*after, left - 1) >= 0 for after in results(size, waiting, m)):
                return m
            m += 1
        return -1

    def results(size, waiting, m):
        late, rest = waiting[0], waiting[1:] + (m,)
        out = []
        if late is None or late >= size:
            out.append((size, tidy(rest, 0, size)))
        else:
            out.append((late, tidy(rest, 0, late)))
            out.append((size - late, tidy(rest, late, size)))
        return out

    def tidy(waiting, low, high):
        # a question that splits nothing any more is the same as no question
        return tuple(m - low if m is not None and low < m < high else None for m in waiting)

    def need(low, high, waiting):
        lost = next((i for i, m in enumerate(waiting) if m is not None and low <= m < high), d)
        level = 0
        while levels[level] < high - low + 1:
            level += 1
        return level + lost

    low, high, asked = 1, n, []
    while low < high:
        waiting = [None] * d + asked
        waiting = tuple(waiting[len(waiting) - d:])
        m = plan(high - low + 1, tidy([None if w is None else w - low + 1 for w in waiting], 0, high - low + 1), q - len(asked))
        if m < 0:
            print("no plan")
            return
        asked.append(low + m - 1)
        late = waiting[0]
        if late is None:
            continue
        waiting = waiting[1:] + (asked[-1],)
        if x > 0:
            yes = x <= late
        elif late < low or late >= high:
            yes = late >= high
        else:
            a, b = need(low, late, waiting), need(late + 1, high, waiting)
            yes = a > b or a == b and late - low + 1 >= high - late
        if yes:
            high = min(high, late)
        else:
            low = max(low, late + 1)
    print(low)
    print(len(asked))
    print(*asked)


main()
