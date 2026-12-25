import sys


def main():
    n, m, f = map(int, sys.stdin.read().split())
    mod = 1000000007
    f = min(f, m)
    ways = {(0, f): (1, 0)}
    for step in range(n + m):
        nxt = {}
        for (tens, drawer), (cnt, lost) in ways.items():
            twenties = step - tens
            moves = []
            if tens < n:
                moves.append(((tens + 1, drawer + 1), lost))
            if twenties < m:
                if drawer:
                    moves.append(((tens, drawer - 1), lost))
                else:
                    moves.append(((tens, 0), lost + cnt))
            for key, value in moves:
                a, b = nxt.get(key, (0, 0))
                nxt[key] = ((a + cnt) % mod, (b + value) % mod)
        ways = nxt
    print(sum(v[1] for v in ways.values()) % mod)


main()
