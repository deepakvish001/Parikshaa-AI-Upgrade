# Args: seed t k c S E [mode]. Prints one test with t days.
# k = 0 picks a random k in 1..4 for every day; c = 0 picks a random number of periods 0..4 for every teacher.
# The day is [S, E); busy periods can start before S or end after E (values in 0..10^6, near the day).
# One teacher's periods are in time order and never overlap (they may touch).
# Modes: random (default),
#        touch (periods of different teachers that touch: zero-length "gaps" must not be printed),
#        edges (periods across S and E, and periods fully outside the day),
#        heavy (long periods that cover most of the day: marking minute by minute is far too slow),
#        sparse (few short periods: many free windows),
#        nested (the first teacher has one long period, the others have short ones inside it:
#                the end of the busy time must not move back),
#        inside (every period lies in the middle half of the day: free time at both ends).
import random
import sys

args = sys.stdin.readline().split()
seed, t, k0, c0, S, E = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
LO = max(0, S - (E - S) // 4)
HI = min(10**6, E + (E - S) // 4)


def teacher(c, lo, hi, maxlen, touch_list=None):
    c = min(c, (hi - lo) // 2)
    if c <= 0:
        return []
    vals = sorted(rng.sample(range(lo, hi + 1), 2 * c))
    per = [[vals[2 * i], vals[2 * i + 1]] for i in range(c)]
    for p in per:
        if p[1] - p[0] > maxlen:
            p[1] = p[0] + maxlen
    for i in range(1, c):
        if rng.random() < 0.2:
            per[i][0] = per[i - 1][1]  # touch the previous period of the same teacher
    if touch_list is not None:
        for p in per:
            touch_list.extend(p)
    return [tuple(p) for p in per]


def day():
    k = k0 if k0 > 0 else rng.randint(1, 4)
    teachers = []
    ends = []
    for _ in range(k):
        c = c0 if c0 > 0 else rng.randint(0, 4)
        if mode == "nested":
            q = (E - S) // 4
            if not teachers:
                per = [(S + q // 2, E - q)]
            else:
                per = teacher(c, S + q // 2, E - q, max(1, (E - S) // (40 * c or 1)))
        elif mode == "inside":
            q = (E - S) // 4
            per = teacher(c, S + q, E - q, max(1, (E - S) // (4 * max(1, c))))
        elif mode == "heavy":
            per = teacher(c, LO, HI, 10**6)
        elif mode == "sparse":
            per = teacher(c, LO, HI, max(1, (E - S) // (8 * max(1, c * k))))
        elif mode == "touch" and ends and rng.random() < 0.8:
            # build this teacher's periods from the ends of earlier teachers
            pts = sorted(set(rng.sample(ends, min(len(ends), 2 * c))))
            per = []
            for i in range(0, len(pts) - 1, 2):
                if pts[i] < pts[i + 1]:
                    per.append((pts[i], pts[i + 1]))
        else:
            per = teacher(c, LO, HI, max(1, (E - S) // 3), ends)
        if mode == "edges" and rng.random() < 0.5:
            extra = []
            if S > 0:
                a = rng.randint(max(0, S - 50), S - 1)
                extra.append((a, rng.randint(S, min(E, S + 30)) if rng.random() < 0.7 else rng.randint(a + 1, S)))
            if E < 10**6:
                b = rng.randint(E + 1, min(10**6, E + 50))
                extra.append((rng.randint(max(S, E - 30), E) if rng.random() < 0.7 else rng.randint(E, b - 1), b))
            per = sorted(per + extra)
            fixed = []
            for p in per:
                if fixed and p[0] < fixed[-1][1]:
                    continue
                fixed.append(p)
            per = fixed
        teachers.append(per)
    return k, teachers


lines = [str(t)]
for _ in range(t):
    k, teachers = day()
    lines.append(f"{k} {S} {E}")
    for per in teachers:
        lines.append(" ".join([str(len(per))] + [f"{a} {b}" for a, b in per]))
print("\n".join(lines))
