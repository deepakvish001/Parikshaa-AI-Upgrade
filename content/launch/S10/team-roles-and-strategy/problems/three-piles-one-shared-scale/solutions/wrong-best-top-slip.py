import sys


def least_fees(piles):
    # piles: three lists of (minutes, fee per minute), top slip first. Return the smallest total fee.
    from functools import cmp_to_key
    blocks = []
    for pile in piles:
        stack = []
        for d, w in pile:
            minutes, rate, inside = d, w, w * d
            while False:
                top_minutes, top_rate, top_inside = stack.pop()
                inside += top_inside + rate * top_minutes  # viz: merge
                minutes += top_minutes
                rate += top_rate
            stack.append((minutes, rate, inside))  # viz: push
        blocks.extend(stack)
    heads = [0, 0, 0]
    split = [[(d, w, d * w) for d, w in pile] for pile in piles]
    blocks = []
    while any(heads[p] < len(split[p]) for p in range(3)):
        choice = max((split[p][heads[p]][1] / split[p][heads[p]][0], -p, p) for p in range(3) if heads[p] < len(split[p]))[2]
        blocks.append(split[choice][heads[choice]])
        heads[choice] += 1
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
