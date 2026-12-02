import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n = int(data[1 + k])
        a, b = 0, 1   # F(0), F(1)
        for _ in range(n):
            a, b = b, (a + b) % MOD
        out.append(a)
    print("\n".join(map(str, out)))


main()
