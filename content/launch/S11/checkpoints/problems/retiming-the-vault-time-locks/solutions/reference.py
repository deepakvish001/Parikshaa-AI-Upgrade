import sys


def least_cost(t, p, q, a, b):
    # t, p, q have n items; a[i] and b[i] are the window between lock i + 1 and lock i + 2. Return the least cost.
    left = []  # (-position, weight): breakpoints left of the minimum, largest first
    right = []  # (position, weight): breakpoints right of the minimum, smallest first
    shift_left = shift_right = 0
    best = 0
    for i in range(len(t)):
        if i:
            shift_left += a[i - 1]
            shift_right += b[i - 1]
        x = t[i]
        # cost q for every minute after x
        need, moved = q[i], 0
        while need and left and shift_left - left[0][0] > x:
            key, weight = left[0]
            at = shift_left - key
            take = weight if weight < need else need
            if take == weight:
                heappop(left)
            else:
                heapreplace(left, (key, weight - take))
            best += take * (at - x)
            heappush(right, (at - shift_right, take))
            need -= take
            moved += take
        if moved:
            heappush(left, (shift_left - x, moved))
        if need:
            heappush(right, (x - shift_right, need))
        # cost p for every minute before x
        need, moved = p[i], 0
        while need and right and right[0][0] + shift_right < x:
            key, weight = right[0]
            at = key + shift_right
            take = weight if weight < need else need
            if take == weight:
                heappop(right)
            else:
                heapreplace(right, (key, weight - take))
            best += take * (x - at)
            heappush(left, (shift_left - at, take))
            need -= take
            moved += take
        if moved:
            heappush(right, (x - shift_right, moved))
        if need:
            heappush(left, (shift_left - x, need))  # viz: lock
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    body = data[1:1 + 3 * n]
    gaps = data[1 + 3 * n:]
    print(least_cost(body[0::3], body[1::3], body[2::3], gaps[0::2], gaps[1::2]))


from heapq import heappop, heappush, heapreplace

main()
