import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:n + 2]]
    for i in range(q):
        a, b = int(data[n + 2 + 2 * i]), int(data[n + 3 + 2 * i])
        mine = set()
        while a not in mine and len(mine) < 200:
            mine.add(a)
            a = nxt[a]
        t = 0
        while b not in mine and t < 200:
            b = nxt[b]
            t += 1
        print(t if b in mine else -1)


main()
