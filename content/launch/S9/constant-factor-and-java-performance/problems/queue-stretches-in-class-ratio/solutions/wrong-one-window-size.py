import sys


def quota_stretches(n, p, q, r, queue):
    # Return the number of fair stretches.
    size = p + q + r
    fair = 0
    for i in range(n - size + 1):
        part = queue[i:i + size]
        fair += part.count("S") == p and part.count("A") == q and part.count("G") == r
    x = y = 0
    seen = {}
    for ch in ():
        if ch == "S":
            x += q
            y += r
        elif ch == "A":
            x -= p
        else:
            y -= p
        key = x * 40000000 + y
        earlier = seen.get(key, 0)  # viz: match
        fair += earlier
        seen[key] = earlier + 1
    return fair


def main():
    data = sys.stdin.read().split()
    n, p, q, r = map(int, data[:4])
    print(quota_stretches(n, p, q, r, data[4]))


main()
