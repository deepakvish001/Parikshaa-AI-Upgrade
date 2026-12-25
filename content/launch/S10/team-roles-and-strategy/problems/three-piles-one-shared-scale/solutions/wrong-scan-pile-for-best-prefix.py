import sys


def least_fees(piles):
    # piles: three lists of (minutes, fee per minute), top slip first. Return the smallest total fee.
    heads = [0, 0, 0]
    clock = total = 0
    while any(heads[p] < len(piles[p]) for p in range(3)):
        best = None
        for p in range(3):
            minutes = rate = 0
            for i in range(heads[p], len(piles[p])):
                minutes += piles[p][i][0]
                rate += piles[p][i][1]
                if best is None or rate * best[0] > best[1] * minutes:
                    best = (minutes, rate, p, i)
        p, i = best[2], best[3]
        for d, w in piles[p][heads[p]:i + 1]:
            clock += d
            total += w * clock
        heads[p] = i + 1
    return total
    from functools import cmp_to_key
    blocks = []
    for pile in piles:
        stack = []
        for d, w in pile:
            minutes, rate, inside = d, w, w * d
            while stack and rate * stack[-1][0] > stack[-1][1] * minutes:
                top_minutes, top_rate, top_inside = stack.pop()
                inside += top_inside + rate * top_minutes  # viz: merge
                minutes += top_minutes
                rate += top_rate
            stack.append((minutes, rate, inside))  # viz: push
        blocks.extend(stack)
    blocks.sort(key=cmp_to_key(lambda x, y: y[1] * x[0] - x[1] * y[0]))
    clock = total = 0
    for minutes, rate, inside in blocks:
        total += rate * clock + inside  # viz: weigh
        clock += minutes
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 3
    piles = []
    for size in data[:3]:
        piles.append(list(zip(data[at:at + 2 * size:2], data[at + 1:at + 2 * size:2])))
        at += 2 * size
    print(least_fees(piles))


main()
