import sys


def partners(m, w, a):
    # w[0..m-1], a[0..n-1]. Return a list of (score, count), one for each satellite.
    worth = [sum(w[b] for b in range(m) if s >> b & 1) for s in range(1 << m)]
    slow = []
    for i, x in enumerate(a):
        top, many = -1, 0
        for j, y in enumerate(a):
            if i != j:
                score = worth[x | y]
                if score > top:
                    top, many = score, 1
                elif score == top:
                    many += 1
        slow.append((top, many))
    return slow
    size = 1 << m
    best = [-(10**18)] * size
    ways = [0] * size
    for x in a:
        best[x] = 0
        ways[x] += 1
    for b in range(m):
        bit = 1 << b
        for start in range(0, size, 2 * bit):
            for lo in range(start, start + bit):
                hi = lo + bit
                v0, c0, v1, c1 = best[lo], ways[lo], best[hi], ways[hi]
                # the query does not want band b
                if v0 < v1:
                    best[lo], ways[lo] = v1, c1
                elif v0 == v1:
                    ways[lo] = c0 + c1
                # the query wants band b
                gain = v1 + w[b]
                top = max(gain, v0)
                best[hi], ways[hi] = top, (c1 if gain == top else 0) + (c0 if v0 == top else 0)  # viz: merge
    answer = []
    for x in a:
        want = size - 1 - x
        own = sum(w[b] for b in range(m) if x >> b & 1)
        count = ways[want] - (1 if best[want] == 0 else 0)
        answer.append((own + best[want], count))
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[1]
    for score, count in partners(m, data[2:2 + m], data[2 + m:]):
        print(score, count)


main()
