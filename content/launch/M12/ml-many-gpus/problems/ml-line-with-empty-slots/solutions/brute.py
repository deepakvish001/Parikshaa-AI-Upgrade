import sys


def line_day(rows, setup, fwd, bwd, belt):
    sheds = len(setup)
    free = [0] * sheds
    busy = 0
    for r in rows:
        clock = 0
        for s in range(sheds):
            need = setup[s] + r * fwd[s]
            start = max(clock, free[s])
            free[s] = start + need
            busy += need
            clock = free[s] + belt[s]
    turn = free[-1]
    end = turn
    for r in rows:
        clock = turn
        for s in range(sheds - 1, -1, -1):
            need = setup[s] + r * bwd[s]
            start = max(clock, free[s])
            free[s] = start + need
            busy += need
            end = free[s]
            if s > 0:
                clock = free[s] + belt[s - 1]
    return end, 1 - busy / (sheds * end)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        S, m = data[at], data[at + 1]
        at += 2
        parts = []
        for size in (m, S, S, S, S):
            parts.append(data[at:at + size])
            at += size
        end, idle = line_day(*parts)
        print("%.6f %.6f" % (end, idle))


main()
