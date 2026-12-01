import sys

# Lay out every single sock, sort them so equal colours sit together, and pair
# neighbours one by one. A sock with no partner needs 1 bought sock.


def solve(bundles):
    if sum(a for _, a in bundles) > 10 ** 6:
        sys.exit("brute: too many socks")
    socks = []
    for c, a in bundles:
        socks += [c] * a
    socks.sort()
    pairs = single = 0
    i = 0
    while i < len(socks):
        if i + 1 < len(socks) and socks[i] == socks[i + 1]:
            pairs += 1
            i += 2
        else:
            single += 1
            i += 1
    return pairs, single


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        bundles = []
        for _ in range(n):
            bundles.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        p, s = solve(bundles)
        out.append(f"{p} {s}")
    print("\n".join(out))


main()
