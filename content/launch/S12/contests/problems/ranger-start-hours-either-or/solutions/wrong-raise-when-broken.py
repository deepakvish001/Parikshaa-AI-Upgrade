import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    hours = [0] * (n + 1)
    notes = [data[2 + 6 * i: 8 + 6 * i] for i in range(m)]

    def holds(a, s, p):
        return hours[int(a)] >= int(p) if s == ">=" else hours[int(a)] <= int(p)

    for _ in range(30):
        broken = False
        for x in notes:
            if holds(*x[:3]) or holds(*x[3:]):
                continue
            broken = True
            ups = [(int(h[2]), int(h[0])) for h in (x[:3], x[3:]) if h[1] == ">="]
            if not ups:
                print(-1)
                return
            hour, who = min(ups)
            hours[who] = hour
        if not broken:
            print(max(hours))
            return
    print(-1)


main()
