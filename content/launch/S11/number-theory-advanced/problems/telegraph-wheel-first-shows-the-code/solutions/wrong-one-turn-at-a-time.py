import sys


def main():
    data = sys.stdin.read().split()
    p, k, b = int(data[0]), int(data[1]), int(data[2])
    a = [int(v) for v in data[3:]]
    target, turn, table = b, 1, {}
    for r in range(k):
        table.setdefault(target, r)
        turn = turn * a[r] % p
        target = target * pow(a[r], p - 2, p) % p
    now = 1
    for q in range(p):
        if now in table:
            print(q * k + table[now])
            return
        now = now * turn % p
    print(-1)


main()
