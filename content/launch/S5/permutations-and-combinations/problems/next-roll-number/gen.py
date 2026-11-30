# Args: seed t nlo nhi vlo vhi [mode]. Prints t roll numbers, each of length n in nlo..nhi
# with values in vlo..vhi. Modes (per roll number): random, last (non-increasing: it wraps),
# first (non-decreasing), deep (the pivot is at index 0 and the whole rest must be reversed),
# mix (default: each roll number picks one of the four).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, vlo, vhi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "mix"
rng = random.Random(seed)


def make(n, m):
    a = [rng.randint(vlo, vhi) for _ in range(n)]
    if m == "last":
        a.sort(reverse=True)
    elif m == "first":
        a.sort()
    elif m == "deep" and n >= 2:
        tail = sorted(a[1:], reverse=True)
        if tail[0] > vlo:
            first = rng.randint(vlo, tail[0] - 1)
        else:
            tail[0] = vlo + 1 if vhi > vlo else vlo
            first = vlo
        a = [first] + tail
    return a


cases = []
for _ in range(t):
    n = rng.randint(nlo, nhi)
    m = rng.choice(["random", "last", "first", "deep"]) if mode == "mix" else mode
    cases.append(make(n, m))
assert 1 <= t <= 10000 and sum(map(len, cases)) <= 70000
out = [str(t)]
for a in cases:
    out.append(str(len(a)))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
