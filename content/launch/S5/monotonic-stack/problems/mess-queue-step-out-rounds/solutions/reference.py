import sys


def rounds_to_settle(h):
    # The stack keeps students who are still waiting for a taller-or-equal student behind them.
    # Heights on the stack strictly fall from bottom to top. st_r[j] is the round in which the
    # student st_h[j] steps out (0 = never).
    st_h = []
    st_r = []
    best = 0
    for x in h:
        r = 0
        while st_h and st_h[-1] <= x:
            # The student on top is not taller than x, so x outlives him: x can only go
            # after everyone between x and the next taller student in front has gone.
            r = max(r, st_r[-1])
            st_h.pop()
            st_r.pop()  # viz: pop
        r = r + 1 if st_h else 0  # viz: round
        st_h.append(x)
        st_r.append(r)
        best = max(best, r)
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        h = [int(v) for v in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(rounds_to_settle(h)))
    sys.stdout.write("\n".join(out) + "\n")


main()
