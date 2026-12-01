import sys

# Try every subset of the weights 1..n for the left pan and print the first one whose
# sum minus the rest is exactly d, or -1 if none works. Only for small n.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for i in range(t):
        n, d = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        if n > 16:
            sys.exit("brute: n is too big")
        total = n * (n + 1) // 2
        found = None
        for mask in range(1 << n):
            s = sum(w for w in range(1, n + 1) if mask >> (w - 1) & 1)
            if s - (total - s) == d:
                found = [w for w in range(1, n + 1) if mask >> (w - 1) & 1]
                break
        if found is None:
            out.append("-1")
        else:
            out.append(str(len(found)))
            out.append(" ".join(map(str, found)))
    print("\n".join(out))


main()
