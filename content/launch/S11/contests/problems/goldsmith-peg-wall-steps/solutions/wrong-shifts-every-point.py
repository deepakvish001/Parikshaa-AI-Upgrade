import sys
from heapq import heappush, heappop


def cheapest_fix(n, lo, hi, up, down, a):
    # Return the smallest total cost.
    left, right = [], []  # left: [-position, weight], right: [position, weight]
    shift_left = shift_right = total = 0
    for i, target in enumerate(a):
        if i:
            for item in left:
                item[0] -= lo
            for item in right:
                item[0] += hi
        need = down
        while need and right and right[0][0] + shift_right < target:
            where = right[0][0] + shift_right
            move = min(need, right[0][1])
            total += move * (target - where)
            right[0][1] -= move
            if not right[0][1]:
                heappop(right)
            heappush(left, [-(where - shift_left), move])
            heappush(right, [target - shift_right, move])
            need -= move
        if need:
            heappush(left, [-(target - shift_left), need])
        need = up
        while need and left and -left[0][0] + shift_left > target:
            where = -left[0][0] + shift_left
            move = min(need, left[0][1])
            total += move * (where - target)
            left[0][1] -= move
            if not left[0][1]:
                heappop(left)
            heappush(right, [where - shift_right, move])
            heappush(left, [-(target - shift_left), move])
            need -= move
        heappush(right, [target - shift_right, need]) if need else None  # viz: peg
    return total


def main():
    n, lo, hi, up, down, *a = map(int, sys.stdin.buffer.read().split())
    print(cheapest_fix(n, lo, hi, up, down, a))


main()
