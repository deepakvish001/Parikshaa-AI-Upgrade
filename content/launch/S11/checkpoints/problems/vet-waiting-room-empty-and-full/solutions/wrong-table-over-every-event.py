import sys


def main():
    c, s, a, d = map(int, sys.stdin.read().split())
    ways = {(s, 0, s == 0, s == c): 1}
    for _ in range(a + d):
        step = {}
        for (now, used, empty, full), w in ways.items():
            ups = used
            downs = _ - used
            moves = []
            if ups < a and now < c:
                moves.append((now + 1, used + 1))
            if downs < d and now > 0:
                moves.append((now - 1, used))
            for nxt, u in moves:
                key = (nxt, u, empty or nxt == 0, full or nxt == c)
                step[key] = (step.get(key, 0) + w) % 1000000007
        ways = step
    print(sum(w for (now, used, empty, full), w in ways.items() if empty and full) % 1000000007)


main()
