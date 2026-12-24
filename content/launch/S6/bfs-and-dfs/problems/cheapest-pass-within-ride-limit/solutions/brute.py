import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[:3]
    far = 10**10
    need = [far] * (n + 1)
    need[1] = 0
    for _ in range(k):
        new = need[:]
        for i in range(m):
            a, b, c = data[3 + 3 * i : 6 + 3 * i]
            for x, y in ((a, b), (b, a)):
                value = max(need[x], c)
                if value < new[y]:
                    new[y] = value
        if new == need:
            break
        need = new
    print(need[n] if need[n] < far else -1)


main()
