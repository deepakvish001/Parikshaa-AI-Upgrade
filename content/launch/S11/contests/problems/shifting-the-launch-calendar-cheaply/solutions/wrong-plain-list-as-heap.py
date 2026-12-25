import sys
import heapq


def cheapest_calendar(a, p, q, l, r):
    # Five lists of length n (l[0] and r[0] are not used). Return the smallest cost.
    class heapq:
        @staticmethod
        def heappush(items, item):
            items.append(item)

        @staticmethod
        def heappop(items):
            item = min(items)
            items.remove(item)
            return item

    left, right = [], []
    shift_left = shift_right = best = 0
    for i in range(len(a)):
        if i:
            shift_left += l[i]
            shift_right += r[i]
        day = a[i]
        # cost of being earlier: q[i] units of falling slope
        rest = q[i]
        heapq.heappush(right, (day - shift_right, rest))
        while rest:
            position, weight = heapq.heappop(right)
            at = position + shift_right
            take = min(rest, weight)
            best += take * (day - at)  # viz: early
            heapq.heappush(left, (-(at - shift_left), take))
            if weight > take:
                heapq.heappush(right, (position, weight - take))
            rest -= take
        # cost of being later: p[i] units of rising slope
        rest = p[i]
        heapq.heappush(left, (-(day - shift_left), rest))
        while rest:
            position, weight = heapq.heappop(left)
            at = -position + shift_left
            take = min(rest, weight)
            best += take * (at - day)  # viz: late
            heapq.heappush(right, (at - shift_right, take))
            if weight > take:
                heapq.heappush(left, (position, weight - take))
            rest -= take
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    columns = [data[1 + k:1 + 5 * n:5] for k in range(5)]
    print(cheapest_calendar(*columns))


main()
