# Args: seed T total mode. Prints one test: T strings of ()[]{} whose lengths add up to about
# total (each 1..2*10^5, the sum at most 5*10^5).
# Modes:
#   balanced - random balanced strings (answer YES and a depth)
#   cross    - balanced, then 2 neighbouring closers of different kinds swap: pairs cross
#   lead     - balanced strings with a closer put in front, or a closer on an empty stack
#   open     - balanced strings with extra openers left unclosed at the end
#   deep     - long strings nested very deep, like ((([[[...]]])))
#   mixed    - every kind above, plus fully random strings
import random
import sys

args = sys.stdin.readline().split()
seed, T, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mixed"
rng = random.Random(seed)
OPEN, CLOSE = "([{", ")]}"
MAXLEN = 200000


def balanced(n, p_open):
    # n even; a random walk that opens with chance p_open while it still can
    st, s = [], []
    for i in range(n):
        left = n - i
        if st and (len(st) == left or rng.random() >= p_open):
            s.append(CLOSE[OPEN.index(st.pop())])
        else:
            c = rng.choice(OPEN)
            st.append(c)
            s.append(c)
    return s


def deep(n):
    h = n // 2
    first = [rng.choice(OPEN) for _ in range(h)]
    return first + [CLOSE[OPEN.index(c)] for c in reversed(first)]


def cross(s):
    spots = [i for i in range(len(s) - 1) if s[i] in CLOSE and s[i + 1] in CLOSE and s[i] != s[i + 1]]
    if not spots:
        return list("([)]") if len(s) < 4 else s[:-4] + list("{[}]")
    i = rng.choice(spots)
    s[i], s[i + 1] = s[i + 1], s[i]
    return s


def make(n, m):
    if m == "mixed":
        m = rng.choice(["balanced", "balanced", "cross", "lead", "open", "random"])
    if m == "random" or n == 1:
        return [rng.choice("()[]{}") for _ in range(n)]
    even = max(2, n - n % 2)
    if m == "deep":
        return deep(even)
    s = balanced(even, rng.choice([0.3, 0.5, 0.7]))
    if m == "cross":
        return cross(s) if len(s) >= 4 else list(")(")
    if m == "lead":
        if rng.random() < 0.5 or len(s) < 4:
            return [rng.choice(CLOSE)] + s[:-1] if len(s) > 1 else [rng.choice(CLOSE)]
        h, cut = 0, []
        for i, c in enumerate(s):
            h += 1 if c in OPEN else -1
            if h == 0 and i + 1 < len(s):
                cut.append(i + 1)
        i = rng.choice(cut) if cut else len(s) - 1
        return s[:i] + [rng.choice(CLOSE)] + s[i:-1]
    if m == "open":
        k = rng.randint(1, 3)
        return s[: max(0, len(s) - k)] + [rng.choice(OPEN) for _ in range(k)]
    return s


# split total into T lengths, each 1..MAXLEN
lens = [1] * T
rest = max(0, total - T)
while rest > 0:
    i = rng.randrange(T)
    add = min(rest, MAXLEN - lens[i], rng.randint(1, max(1, 2 * total // T)))
    if add <= 0:
        continue
    lens[i] += add
    rest -= add
lines = []
for n in lens:
    s = make(n, mode)[:MAXLEN]
    lines.append("".join(s))
print(T)
print("\n".join(lines))
