import sys


def total_pushes(x, a):
    # a[i] coins lie on square x[i]. Return the number of pushes.
    if max(a) > 1:
        count = sum(a)
        moment = sum(p * q for p, q in zip(x, a))
        shift = count * (count + 1) // 2 - moment
        first = -(shift // count)
        hole = (count + 1) * first + shift
        final = sum(y * y for y in range(first, first + count + 1) if y != hole)
        return (final - sum(p * p * q for p, q in zip(x, a))) // 2
    piles = sorted(zip(x, a))
    far = 4 * 10**9
    # empty squares as segments: left of the current square, and from it to the right; the nearest is on top
    left = [(-far, piles[0][0] - 1)]
    right = [(piles[0][0], far)]
    pushes = 0
    for at, coins in piles:
        while right[-1][0] < at:
            lo, hi = right.pop()
            if hi < at:
                left.append((lo, hi))
            else:
                left.append((lo, at - 1))
                right.append((at, hi))
        for _ in range(coins):
            r, end = right.pop()
            if r < end:
                right.append((r + 1, end))
            if r == at:
                continue
            start, l = left.pop()
            if start < l:
                left.append((start, l - 1))
            pushes += (at - l) * (r - at)  # viz: coin
            hole = l + r - at
            if hole < at:
                left.append((hole, hole))
            else:
                right.append((hole, hole))
    return pushes


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_pushes(data[1::2], data[2::2]))


main()
