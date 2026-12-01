# Args: seed t lo hi mode. Prints t bracket strings, each of length about lo..hi (at least 1).
# Modes:
#   rand    every character random (answers are mostly 0 or small)
#   bal     a balanced string (the answer is the whole length)
#   cut     balanced blocks, then one fault: a wrong-kind closer, an extra closer,
#           or openers left at the end; sometimes balanced-looking text follows the fault
#   cross   balanced blocks, then a crossing like "([)]" that counters per kind accept
#   deep    one long nesting "<[({...})]>" of random kinds, sometimes broken near the end
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4]
rng = random.Random(seed)
OPEN = "([{<"
CLOSE = ")]}>"


def balanced(n):
    """A random balanced string of even length n (n >= 0)."""
    out, st = [], []
    rest = n
    while rest > 0:
        if st and (len(st) == rest or rng.random() < 0.5):
            out.append(CLOSE[st.pop()])
        else:
            k = rng.randrange(4)
            st.append(k)
            out.append(OPEN[k])
        rest -= 1
    return "".join(out)


def blocks(n):
    """Balanced blocks side by side, total length about n."""
    parts = []
    while sum(map(len, parts)) < n:
        parts.append(balanced(2 * rng.randint(1, max(1, min(20, n // 2)))))
    return "".join(parts)


def tail(n):
    """Text after a fault: often balanced, so a solution that does not stop finds more."""
    return blocks(n) if rng.random() < 0.7 else "".join(rng.choice(OPEN + CLOSE) for _ in range(n))


def one(n):
    if mode == "rand":
        return "".join(rng.choice(OPEN + CLOSE) for _ in range(max(1, n)))
    if mode == "bal":
        return balanced(max(2, n - n % 2))
    if mode == "deep":
        d = max(1, n // 2)
        ks = [rng.randrange(4) for _ in range(d)]
        s = "".join(OPEN[k] for k in ks) + "".join(CLOSE[k] for k in reversed(ks))
        if rng.random() < 0.5:
            i = rng.randrange(d, 2 * d)
            s = s[:i] + CLOSE[(ks[2 * d - 1 - i] + 1) % 4] + s[i + 1:]
        return s
    head = blocks(max(0, n * 2 // 3))
    if mode == "cross":
        a, b = rng.sample(range(4), 2)
        fault = OPEN[a] + OPEN[b] + CLOSE[a] + CLOSE[b]
    else:
        r = rng.random()
        if r < 0.35:
            k = rng.randrange(4)
            fault = OPEN[k] + balanced(2 * rng.randint(0, 3)) + CLOSE[(k + rng.randint(1, 3)) % 4]
        elif r < 0.65:
            fault = CLOSE[rng.randrange(4)]
        else:
            fault = OPEN[rng.randrange(4)] + balanced(2 * rng.randint(0, 3))
    return head + fault + tail(max(0, n - len(head) - len(fault)))


print(t)
for _ in range(t):
    print(one(rng.randint(lo, hi)))
