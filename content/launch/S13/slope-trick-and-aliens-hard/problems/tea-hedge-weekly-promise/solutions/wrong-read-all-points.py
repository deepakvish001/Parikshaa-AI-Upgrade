import sys
from bisect import bisect_left
from heapq import heappush, heapreplace


def total_trim(n, step, height, promise):
    # Return the total cost of all n weeks.
    def replay(log):
        # log: (place, how many) for a bend point, (place, 0) for a question:
        # the sum of the distances from place down to all points below it
        places = sorted({p for p, m in log if m})
        size = len(places)
        count, summed = [0] * (size + 1), [0] * (size + 1)
        answer = 0
        have = {}
        for p, m in log:
            if m:
                have[p] = have.get(p, 0) + m
            else:
                answer += sum((p - q) * k for q, k in have.items() if q < p)
            continue
            i = bisect_left(places, p)
            if m:
                i += 1
                s = p * m
                while i <= size:
                    count[i] += m
                    summed[i] += s
                    i += i & -i
            else:
                while i:
                    answer += p * count[i] - summed[i]
                    i &= i - 1
        return answer

    def before(a, wanted):
        # the cost of all bushes before bush i when bush i has height wanted[i], summed over i
        left, right = [], []  # left: negated; true place in right = stored + off
        llog, rlog = [], []
        off = total = lowest = 0
        for i in range(n):
            x, v = a[i], wanted[i]
            total += lowest  # viz: bush
            off += step
            if not left:
                left, right = [-x], [x - off]
                llog, rlog = [(-x, 1)], [(x - off, 1)]
                continue
            lo, hi = -left[0], right[0] + off
            if v < lo:
                llog.append((-v, 0))
            elif v > hi:
                rlog.append((v - off, 0))
            if x < lo:
                lowest += lo - x
                heapreplace(left, -x)
                heappush(left, -x)
                heappush(right, lo - off)
                llog += (-lo, -1), (-x, 2)
                rlog.append((lo - off, 1))
            elif x > hi:
                lowest += x - hi
                heapreplace(right, x - off)
                heappush(right, x - off)
                heappush(left, -hi)
                rlog += (hi - off, -1), (x - off, 2)
                llog.append((-hi, 1))
            else:
                heappush(left, -x)
                heappush(right, x - off)
                llog.append((-x, 1))
                rlog.append((x - off, 1))
        return total + replay(llog) + replay(rlog)

    own = sum(abs(x - v) for x, v in zip(height, promise))
    mirror = [-x for x in reversed(height)], [-v for v in reversed(promise)]
    return own + before(height, promise) + before(*mirror)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(total_trim(n, data[1], data[2:n + 2], data[n + 2:]))


main()
