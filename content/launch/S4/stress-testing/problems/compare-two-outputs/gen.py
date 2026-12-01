# Args: seed T maxlines maxlen mode. Prints one test: T, then for each test the brute output
# (a count and the lines) and the fast output (a count and the lines).
# The brute output of each test has 0..maxlines random lines (numbers, words, some with leading
# spaces, some empty, some only spaces), each at most maxlen characters.
# The fast output is a copy with random spaces added at the END of some lines (never a difference),
# and then, in 1 random test (or none), 1 change chosen by the mode:
#   same       - no change: the answer is ALL MATCH
#   content    - 1 line gets other text, the line count stays the same (kills "compare counts only")
#   blankextra - 1 extra line that is empty or only spaces at the end (kills "missing = empty line")
#   blankless  - the brute output gets that extra blank line instead
#   lead       - 1 line gets 1 to 3 spaces at the START (kills "trim both ends")
#   missing    - the fast output loses its last line
#   extra      - the fast output gets 1 more non-empty line
#   any        - 1 of the changes above, chosen at random
# Both outputs of a test are counted, and 1 extra line may be added, so the tests keep
# 2 * T * (maxlines + 1) <= 10000 to stay within the limit on the total number of lines.
import random
import sys

args = sys.stdin.readline().split()
seed, T, maxlines, maxlen = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
WORDS = ["YES", "NO", "Yes", "-1", "0", "OK", "IMPOSSIBLE", "Case", "missing", "[1]"]


def rand_line():
    r = rng.random()
    if r < 0.08:
        return ""
    if r < 0.12:
        return " " * rng.randint(1, 3)
    if r < 0.5:
        k = rng.randint(1, 6)
        s = " ".join(str(rng.randint(-99, 999)) for _ in range(k))
    elif r < 0.8:
        s = rng.choice(WORDS)
    else:
        s = "Case #%d: %d" % (rng.randint(1, 9), rng.randint(0, 99))
    if rng.random() < 0.1:
        s = " " * rng.randint(1, 2) + s
    return s[:maxlen].rstrip(" ") if len(s) > maxlen else s


def pad(s):
    if rng.random() < 0.3 and len(s) < maxlen:
        return s + " " * rng.randint(1, maxlen - len(s))
    return s


def other(s):
    while True:
        o = rand_line()
        if o.rstrip(" ") != s.rstrip(" "):
            return o


tests = []
for _ in range(T):
    brute = [rand_line() for _ in range(rng.randint(0, maxlines))]
    fast = [pad(s) for s in brute]
    tests.append([brute, fast])

change = mode
if mode == "any":
    change = rng.choice(["same", "content", "blankextra", "blankless", "lead", "missing", "extra"])
t = rng.randrange(T)
brute, fast = tests[t]
if change == "content":
    if not brute:
        brute.append("1")
        fast.append("1")
    j = rng.randrange(len(brute))
    fast[j] = other(brute[j])
elif change == "blankextra":
    fast.append(" " * rng.randint(0, 3))
elif change == "blankless":
    brute.append(" " * rng.randint(0, 3))
elif change == "lead":
    cand = [j for j, s in enumerate(brute) if s.strip(" ") and len(s.rstrip(" ")) + 3 <= maxlen]
    if not cand:
        brute.append("5")
        fast.append("5")
        cand = [len(brute) - 1]
    j = rng.choice(cand)
    fast[j] = " " * rng.randint(1, 3) + fast[j]
elif change == "missing":
    if not brute:
        brute.append("2")
    else:
        fast.pop()
elif change == "extra":
    s = rand_line()
    fast.append(s if s.strip(" ") else "0")

out = [str(T)]
for brute, fast in tests:
    out.append(str(len(brute)))
    out.extend(brute)
    out.append(str(len(fast)))
    out.extend(fast)
sys.stdout.write("\n".join(out) + "\n")
