import sys


def main():
    s = sys.stdin.readline().strip()
    flip = dict(zip("ilovwxbdpq", "ilovwxdbqp"))
    n = len(s)
    total = 0
    for c in range(2 * n - 1):
        a, b = c // 2, (c + 1) // 2
        while a >= 0 and b < n and flip.get(s[a]) == s[b]:
            total += 1
            a -= 1
            b += 1
    print(total)


main()
