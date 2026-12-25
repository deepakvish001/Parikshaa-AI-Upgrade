import sys
from bisect import bisect_right
from math import isqrt


def count_stops(value, events):
    # An event is (type, a, b) as in the input, trays counted from 1. Return the stops of each walk.
    n = len(value)
    value = list(value)
    width = isqrt(n) + 1

    def records(start):
        chain, top = [], 0
        for v in value[start:start + width]:
            if v > top:
                top = v
                chain.append(v)
        return chain

    chains = [records(s) for s in range(0, n, width)]
    out = []
    for t, a, b in events:
        if t == 1:
            value[a - 1] = b
            k = (a - 1) // width
            chains[k] = records(k * width)  # viz: change
        else:
            low, high = a - 1, b - 1
            first, last = low // width, high // width
            top = stops = 0
            end = high + 1 if first == last else (first + 1) * width
            for v in value[low:end]:
                if v > top:
                    top = v
                    stops += 1
            if first != last:
                for chain in chains[first + 1:last]:
                    if chain[-1] > top:
                        stops += len(chain) - bisect_right(chain, top)
                        top = chain[-1]
                for v in value[last * width:high + 1]:
                    if v > top:
                        top = v
                        stops += 1
            out.append(stops)  # viz: walk
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    value = [next(data) for _ in range(n)]
    events = [(next(data), next(data), next(data)) for _ in range(q)]
    print(*count_stops(value, events), sep="\n")


main()
