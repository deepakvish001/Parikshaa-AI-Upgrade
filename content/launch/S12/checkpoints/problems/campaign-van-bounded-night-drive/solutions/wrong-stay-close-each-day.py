import sys
import heapq


def least_loss(n, a, w, lo, hi):
    # a, w, lo, hi are lists for days 0..n-1 (lo[0] = hi[0] = 0). Return the smallest total loss.
    x, total = a[0], 0
    for i in range(n):
        x = min(x + hi[i], max(x + lo[i], a[i]))
        total += w[i] * abs(x - a[i])
    return total
    left, right = [], []
    shift_left = shift_right = best = 0
    for i in range(n):
        shift_left += lo[i]
        shift_right += hi[i]
        place = a[i]
        rest, moved = w[i], 0
        while rest and left and shift_left - left[0][0] > place:
            key, have = left[0]
            top = shift_left - key
            take = min(rest, have)
            if take == have:
                heapq.heappop(left)
            else:
                heapq.heapreplace(left, (key, have - take))
            heapq.heappush(right, (top - shift_right, take))
            best += take * (top - place)
            moved += take
            rest -= take
        if moved:
            heapq.heappush(left, (shift_left - place, moved))
        if rest:
            heapq.heappush(right, (place - shift_right, rest))
        rest, moved = w[i], 0
        while rest and right and right[0][0] + shift_right < place:
            key, have = right[0]
            top = key + shift_right
            take = min(rest, have)
            if take == have:
                heapq.heappop(right)
            else:
                heapq.heapreplace(right, (key, have - take))
            heapq.heappush(left, (shift_left - top, take))
            best += take * (place - top)
            moved += take
            rest -= take
        if moved:
            heapq.heappush(right, (place - shift_right, moved))
        if rest:
            heapq.heappush(left, (shift_left - place, rest))  # viz: day
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    a = [d[1]] + d[3::4]
    w = [d[2]] + d[4::4]
    lo = [0] + d[5::4]
    hi = [0] + d[6::4]
    print(least_loss(n, a, w, lo, hi))


main()
