import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = data[2:2 + n]
    out = []
    for k in range(q):
        l = int(data[2 + n + 2 * k])
        r = int(data[3 + n + 2 * k])
        before = set(a[:l - 1])
        inside = set(a[l - 1:r])
        after = set(a[r:])
        out.append(len((before & after) - inside))
    print("\n".join(map(str, out)))


main()
