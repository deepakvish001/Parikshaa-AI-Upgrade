# Args: seed t len mode. Prints one test: "t", then t pairs of lines (keystroke log a, keystroke log b).
# Each log is about len characters long (lowercase letters and '#'). Keep t * 2 * len <= 9 * 10^5.
# mode:
#   rand     - half the pairs type the same final text in 2 different ways (typos fixed with '#'),
#              half type 2 texts that differ by 1 letter (changed, missing or extra)
#   leading  - like rand, but many logs start with '#' keys pressed on an empty text
#   overkill - logs that press '#' more times than there are letters, so the text empties and the
#              extra presses do nothing; then the next pair starts (catches a skip counter that
#              is not reset for each pair)
#   lengths  - pairs whose final texts have the same length but differ in 1 letter
#   allhash  - every key is '#': both texts end empty (the slowest case for erasing at the front)
#   front    - a long run of '#' first, then letters: erasing at the front moves the whole tail
#   samefinal - every pair has equal final texts (all YES)
#   suffix   - one final text has 1 to 3 extra letters at the front, the rest is equal (catches
#              stopping as soon as one log runs out)
import random
import sys

args = sys.stdin.readline().split()
seed, t, L = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
ALPHA = "abc"


def letter():
    return rng.choice(ALPHA)


def type_text(text, budget, lead=False):
    """Keys that end with `text`, about `budget` keys long: typos fixed with '#'."""
    keys = []
    if lead:
        keys.append("#" * rng.randint(1, 4))
    extra = max(0, budget - len(text))
    for ch in text:
        if extra >= 2 and rng.random() < 0.4:
            k = rng.randint(1, max(1, min(3, extra // 2)))
            keys.append("".join(letter() for _ in range(k)) + "#" * k)
            extra -= 2 * k
        keys.append(ch)
    s = "".join(keys)
    if len(s) == 0:
        s = "#"
    return s


def final(s):
    st = []
    for ch in s:
        if ch == "#":
            if st:
                st.pop()
        else:
            st.append(ch)
    return "".join(st)


def near(text):
    if not text:
        return letter()
    i = rng.randrange(len(text))
    kind = rng.randint(0, 2)
    if kind == 0:
        c = rng.choice([x for x in ALPHA if x != text[i]])
        return text[:i] + c + text[i + 1:]
    if kind == 1:
        return text[:i] + text[i + 1:]
    return text[:i] + letter() + text[i:]


pairs = []
for _ in range(t):
    if mode in ("rand", "leading", "samefinal"):
        lead = mode == "leading"
        base = "".join(letter() for _ in range(max(0, rng.randint(L // 3, L // 2 + 1))))
        other = base if (mode == "samefinal" or rng.random() < 0.5) else near(base)
        a = type_text(base, L, lead and rng.random() < 0.7)
        b = type_text(other, L, lead and rng.random() < 0.7)
    elif mode == "overkill":
        k = rng.randint(1, max(1, L // 3))
        a = "".join(letter() for _ in range(k)) + "#" * (k + rng.randint(1, max(1, L // 3)))
        tail = "".join(letter() for _ in range(rng.randint(1, max(1, L // 4))))
        b = rng.choice([tail + "#" * len(tail), "#", tail[:1] + "#"])
        if rng.random() < 0.5:
            a, b = b, a
        if rng.random() < 0.3:
            w = "".join(letter() for _ in range(rng.randint(1, 5)))
            a, b = w, w
    elif mode == "lengths":
        base = "".join(letter() for _ in range(max(1, L // 2)))
        i = rng.randrange(len(base))
        c = rng.choice([x for x in ALPHA if x != base[i]])
        other = base[:i] + c + base[i + 1:]
        a = type_text(base, L)
        b = type_text(other, L)
    elif mode == "suffix":
        base = "".join(letter() for _ in range(max(1, L // 3)))
        other = "".join(letter() for _ in range(rng.randint(1, 3))) + base
        a = type_text(base, L)
        b = type_text(other, L)
        if rng.random() < 0.5:
            a, b = b, a
    elif mode == "allhash":
        a, b = "#" * L, "#" * L
    elif mode == "front":
        h = L * 2 // 3
        a = "#" * h + "".join(letter() for _ in range(L - h))
        b = "#" * (L - 1) + rng.choice(ALPHA) if rng.random() < 0.5 else a
    else:
        raise SystemExit("unknown mode " + mode)
    pairs.append((a, b))

out = [str(t)]
for a, b in pairs:
    out.append(a)
    out.append(b)
sys.stdout.write("\n".join(out) + "\n")
