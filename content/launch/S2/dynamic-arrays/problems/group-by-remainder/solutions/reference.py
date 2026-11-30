import sys


def group_by_remainder(v, k):
    # k NEW lists, numbered 0..k-1. Each value x joins list x % k, in input order.
    groups = [[] for _ in range(k)]
    for i in range(len(v)):
        x = v[i]
        r = x % k
        groups[r].append(x)  # viz: add
    return groups


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(t) for t in data[2:2 + n]]
    groups = group_by_remainder(v, k)
    out = []
    for r in range(k):
        if groups[r]:
            out.append(str(r) + ": " + " ".join(map(str, groups[r])))
        else:
            out.append(str(r) + ": -")
    sys.stdout.write("\n".join(out) + "\n")


main()
