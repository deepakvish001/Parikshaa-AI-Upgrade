import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    need = data[2:2 + n]
    ropes = [(data[2 + n + 2 * j], data[3 + n + 2 * j]) for j in range(m)]
    for mask in range(1 << m):
        got = [0] * n
        chosen = []
        for j, (u, v) in enumerate(ropes):
            pole = v if mask >> j & 1 else u
            got[pole - 1] ^= 1
            chosen.append(pole)
        if got == need:
            print("YES")
            if m:
                print(*chosen)
            return
    print("NO")


main()
