import sys


def close_pairs(n, d, c, queries):
    # c[i] is the design at place i + 1, queries holds (a, b). Return one count a query.
    places = {}
    for i, design in enumerate(c):
        places.setdefault(design, []).append(i + 1)
    seen = {}
    ends = {}  # each place minus d and plus d, built once a design
    for design, spots in places.items():
        ends[design] = [p - d + 1 for p in spots], [p + d - 1 for p in spots]
    answer = []
    for a, b in queries:
        key = (a, b) if a < b else (b, a)
        if key not in seen:
            small, big = places.get(a, []), places.get(b, [])
            other = b
            if len(small) > len(big):
                small, big, other = big, small, a
            total = 0
            if small and big:
                low, high = ends[a if other == b else b]
                total = sum(map(bisect_right, repeat(big), high)) - sum(map(bisect_left, repeat(big), low))
            seen[key] = total  # viz: count
        answer.append(seen[key])  # viz: say
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, d = data[0], data[1], data[2]
    c = data[3:3 + n]
    it = iter(data[3 + n:])
    queries = list(zip(it, it))
    print("\n".join(map(str, close_pairs(n, d, c, queries))))


from bisect import bisect_left, bisect_right
from itertools import repeat

main()
