import sys
from collections import deque
from functools import cmp_to_key


def best_counterweight(target, stones):
    # stones is a list of (weight, strength, stock). Return the largest strength, or -1.
    none = -(1 << 60)
    stones = sorted(stones, key=cmp_to_key(lambda s, t: t[1] * s[0] - s[1] * t[0]))
    rest, total = target, 0
    taken = [0] * len(stones)
    edge = len(stones)  # the first kind that the greedy choice does not use up
    for i, (weight, strength, stock) in enumerate(stones):
        taken[i] = min(stock, rest // weight)
        rest -= taken[i] * weight
        total += taken[i] * strength
        if taken[i] < stock:
            edge = i
            break
    if edge == len(stones):
        return total if rest == 0 else -1
    widest = max(weight for weight, _, _ in stones)
    reach = 2 * widest - 1   # so many stones of a kind can change
    low = widest * widest
    size = low + rest + 1    # cell low + x: the weight differs from the greedy choice by x
    best = [none] * size
    best[low] = 0

    def moved(weight, gain, most, down):
        # up to `most` stones of one kind go out (down) or come in
        after = [none] * size
        for begin in range(min(weight, size)):
            cells = range(size - 1 - begin, -1, -weight) if down else range(begin, size, weight)
            wait = deque()
            bonus = 0
            for turn, x in enumerate(cells):
                if best[x] != none:
                    key = best[x] - bonus
                    while wait and wait[-1][0] <= key:
                        wait.pop()
                    wait.append((key, turn))
                if wait:
                    if wait[0][1] < turn - most:
                        wait.popleft()
                    if wait:
                        after[x] = wait[0][0] + bonus
                bonus += gain
        return after

    for i, (weight, strength, stock) in enumerate(stones):
        out, left = min(taken[i], reach), min(stock - taken[i], reach)
        if out > 0:
            best = moved(weight, -strength, out, True)  # viz: out
        if i >= edge and left > 0:
            best = moved(weight, strength, left, False)  # viz: add
    return total + best[low + rest] if best[low + rest] != none else -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    target, rest = data[1], data[2:]
    print(best_counterweight(target, list(zip(rest[::3], rest[1::3], rest[2::3]))))


main()
