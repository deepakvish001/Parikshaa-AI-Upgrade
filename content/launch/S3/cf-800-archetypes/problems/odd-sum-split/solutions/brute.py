import sys

# Try every way to give each card to group A or group B (2^n ways) and check the rules.


def can(a):
    n = len(a)
    for mask in range(1, (1 << n) - 1):
        sa = sum(a[i] for i in range(n) if mask >> i & 1)
        sb = sum(a[i] for i in range(n) if not mask >> i & 1)
        if sa % 2 == 1 and sb % 2 == 1:
            return True
    return False


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        if n > 16:
            sys.exit("brute: n is too big")
        out.append("YES" if can(a) else "NO")
    print("\n".join(out))


main()
