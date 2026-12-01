import sys

# Try every choice: change nothing, or change tent i to the position of some other tent j
# (a position inside the others is always at least as good as any other place).


def best(a):
    n = len(a)
    ans = max(a) - min(a)
    for i in range(n):
        for j in range(n):
            if i != j:
                b = a[:]
                b[i] = a[j]
                ans = min(ans, max(b) - min(b))
    return ans


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        if n > 60:
            sys.exit("brute: n is too big")
        out.append(str(best(a)))
    print("\n".join(out))


main()
