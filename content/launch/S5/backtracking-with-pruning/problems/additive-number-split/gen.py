# Args: seed t lo hi [mode]. Prints one test: t digit strings, lengths in lo..hi (at most 60).
# Modes:
#   yes (default): a real additive chain: two random starting numbers, then sums, cut to fit.
#   big:   a chain whose numbers pass 2^63 (19 or more digits), so 64-bit integers overflow.
#   no:    a chain with one digit changed, kept only if the answer becomes NO.
#   rand:  random digits (almost always NO).
#   zero:  chains that use the number 0 (0 first, 0 second, or all zeros).
#   two:   two numbers written side by side (only 2 numbers: the answer is NO unless a longer chain exists).
#   tie:   strings with at least two different correct cuts (the shortest first number must win);
#          lo and hi should be small (at most 12), such strings are rare.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "yes"
rng = random.Random(seed)


def solve(s):
    n = len(s)
    for l1 in range(1, n):
        if l1 > 1 and s[0] == "0":
            break
        for l2 in range(1, n - l1):
            if max(l1, l2) > n - l1 - l2 or (l2 > 1 and s[l1] == "0"):
                break
            a, b, pos = int(s[:l1]), int(s[l1:l1 + l2]), l1 + l2
            while pos < n:
                c = str(a + b)
                if not s.startswith(c, pos):
                    break
                pos += len(c)
                a, b = b, a + b
            if pos == n:
                return True
    return False


def cuts(s):
    """How many correct cuts s has."""
    n, found = len(s), 0
    for l1 in range(1, n):
        if l1 > 1 and s[0] == "0":
            break
        for l2 in range(1, n - l1):
            if max(l1, l2) > n - l1 - l2 or (l2 > 1 and s[l1] == "0"):
                break
            a, b, pos = int(s[:l1]), int(s[l1:l1 + l2]), l1 + l2
            while pos < n:
                c = str(a + b)
                if not s.startswith(c, pos):
                    break
                pos += len(c)
                a, b = b, a + b
            found += pos == n
    return found


TIES = []


def number(digits):
    if digits == 1:
        return rng.randint(0, 9)
    return rng.randint(10 ** (digits - 1), 10 ** digits - 1)


def chain(a, b, limit):
    """The longest chain a, b, a+b, ... (at least 3 numbers) whose text fits in limit digits."""
    seq = [a, b, a + b]
    while len("".join(map(str, seq + [seq[-1] + seq[-2]]))) <= limit:
        seq.append(seq[-1] + seq[-2])
    return "".join(map(str, seq))


def make():
    target = rng.randint(lo, hi)
    if mode == "tie":
        if not TIES:
            # every chain that starts with two numbers below 120, kept if another cut fits too
            for a in range(120):
                for b in range(120):
                    s = str(a) + str(b)
                    x, y = a, b
                    while len(s) < hi:
                        x, y = y, x + y
                        s += str(y)
                        if lo <= len(s) <= hi and cuts(s) >= 2:
                            TIES.append(s)
        return rng.choice(TIES)
    for _ in range(1000):
        if mode == "big":
            d1 = rng.randint(1, 19)
            a, b = number(d1), number(rng.randint(20, 28))
        elif mode == "zero":
            pick = rng.randint(0, 2)
            if pick == 0:
                a, b = 0, number(rng.randint(1, 4))
            elif pick == 1:
                a, b = number(rng.randint(1, 4)), 0
            else:
                return "0" * target
        elif mode == "two":
            x = str(number(rng.randint(1, max(1, target // 2))))
            y = str(number(rng.randint(1, max(1, target - len(x)))))
            s = (x + y)[:60]
            return s if len(s) >= 1 else "1"
        elif mode == "rand":
            s = "".join(rng.choice("0123456789") for _ in range(target))
            return s
        else:
            d1 = rng.randint(1, max(1, target // 3))
            d2 = rng.randint(1, max(1, target // 3))
            a, b = number(d1), number(d2)
        s = chain(a, b, hi)
        if lo <= len(s) <= hi:
            if mode == "no":
                for _ in range(50):
                    i = rng.randrange(len(s))
                    u = s[:i] + rng.choice([d for d in "0123456789" if d != s[i]]) + s[i + 1:]
                    if not solve(u):
                        return u
                continue
            return s
    raise SystemExit("could not make a string")


lines = [str(t)]
for _ in range(t):
    s = make()
    assert 1 <= len(s) <= 60
    lines.append(s)
print("\n".join(lines))
