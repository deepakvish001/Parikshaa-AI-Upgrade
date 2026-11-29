# Args: seed q len mode. Prints one test: q, then q shop names (lowercase letters), each 1..len long
# (exactly len for "late", "none", "tricky" and "long"). Keep q * len <= 5 * 10^5.
# Modes:
#   small  - letters a..c only, so many names have no unique letter (the brute checks these)
#   random - letters a..z, random lengths
#   late   - every letter comes 2 or more times except 1 letter near the end
#   none   - every letter comes 2 or more times: the answer is -1
#   tricky - the 1st letter comes back later; a unique letter sits in the middle
#   long   - like late, but the only unique letter is the very last one
import random
import string
import sys

args = sys.stdin.readline().split()
seed, q, length = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ABC = string.ascii_lowercase


def paired(m, letters):
    # m letters (m >= 2) in which every letter used comes at least 2 times
    out = []
    while len(out) + 2 <= m:
        c = rng.choice(letters)
        out += [c, c]
    if len(out) < m:
        out.append(out[0])
    rng.shuffle(out)
    return out


def name():
    if mode == "small":
        return "".join(rng.choice("abc") for _ in range(rng.randint(1, length)))
    if mode == "random":
        return "".join(rng.choice(ABC) for _ in range(rng.randint(1, length)))
    if length < 3:
        return "".join(rng.choice(ABC) for _ in range(length))
    if mode == "none":
        return "".join(paired(length, ABC))
    u = rng.choice(ABC)
    rest = [c for c in ABC if c != u]
    body = paired(length - 1, rest)
    if mode == "long":
        return "".join(body) + u
    if mode == "tricky":
        body[-1] = body[0]
        mid = len(body) // 2
        return "".join(body[:mid] + [u] + body[mid:])
    at = rng.randint(max(0, length - 1 - 5), length - 1)
    return "".join(body[:at] + [u] + body[at:])


print(q)
print("\n".join(name() for _ in range(q)))
