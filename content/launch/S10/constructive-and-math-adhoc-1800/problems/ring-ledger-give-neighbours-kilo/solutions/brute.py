import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    a, b = tuple(d[1:n + 1]), tuple(d[n + 1:])
    if sum(a) != sum(b):
        print(-1)
        return
    seen = {a}
    front = [a]
    for moves in range(31):
        if b in seen:
            print(moves)
            return
        nxt = []
        for s in front:
            for i in range(n):
                t = list(s)
                t[i] -= 2
                t[i - 1] += 1
                t[(i + 1) % n] += 1
                t = tuple(t)
                if t not in seen:
                    seen.add(t)
                    nxt.append(t)
        front = nxt
    print(-1)


main()
