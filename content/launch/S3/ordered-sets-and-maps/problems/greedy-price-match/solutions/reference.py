import sys
from bisect import bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    # Python has no sorted multiset. Sort the cards once; slot s (1..n) holds vals[s - 1].
    # parent[s] points left to a slot that may still be free; find(s) follows it to the
    # rightmost free slot <= s, and 0 means "no card left". A taken slot points to s - 1.
    vals = sorted(int(v) for v in data[2:2 + n])
    parent = list(range(n + 1))

    def find(s):
        while parent[s] != s:
            parent[s] = parent[parent[s]]
            s = parent[s]
        return s

    for j in range(m):
        b = int(data[2 + n + j])
        i = bisect_right(vals, b)  # cards 1..i cost at most b
        r = find(i)
        if r == 0:
            out.append("-1")                                                   # viz: none
        else:
            parent[r] = r - 1
            out.append(str(vals[r - 1]))                                       # viz: take
    sys.stdout.write("\n".join(out) + "\n")


main()
