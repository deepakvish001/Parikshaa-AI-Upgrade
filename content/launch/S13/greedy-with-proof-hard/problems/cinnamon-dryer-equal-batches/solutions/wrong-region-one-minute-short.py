import sys


def least_delay(p, r, d):
    # r and d are 0-based. Return the smallest possible largest delay.
    n = len(r)
    ends = sorted(set(d))
    rank = {e: x for x, e in enumerate(ends)}
    arrivals = sorted(((r[i], rank[d[i]]) for i in range(n)), reverse=True)

    def possible(delay):
        # latest[x]: the latest start of the first batch, when the batches so far with
        # deadline ends[x] or earlier are packed backwards from that deadline
        latest = [e + delay for e in ends]
        seen = [0] * len(ends)  # how many regions latest[x] has passed
        low, high = [], []      # no batch may start strictly between low and high
        for t, first in arrivals:
            least = latest[-1]
            for x in range(first, len(ends)):
                c = latest[x] - p
                y = seen[x]
                while y < len(high) and c < high[y]:
                    if c > low[y]:
                        c = low[y]
                    y += 1
                seen[x] = y
                latest[x] = c
                if c < least:
                    least = c
            if least < t:
                return False
            if least < t + p:
                low.append(least - p + 1)
                high.append(t)
        return True

    span = [0, max(0, max(r) + n * p - ends[0])]  # the answer is between these two
    while span[0] < span[1]:
        middle = sum(span) // 2
        works = possible(middle)  # viz: try
        if works:
            span[1] = middle
        else:
            span[0] = middle + 1
    return span[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_delay(data[1], data[2::2], data[3::2]))


main()
