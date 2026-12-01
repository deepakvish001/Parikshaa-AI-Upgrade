# Args: seed t mlo mhi mode [names]. Prints t tag lists, each with about mlo..mhi tokens.
# Tag names come from a pool of `names` short words (default 6); a small pool makes many repeats.
# Modes:
#   ok      a correct nesting (answer OK d)
#   deep    one long nesting: <a> <b> <c> ... </c> </b> </a> (OK with a big d), sometimes broken
#   wrong   correct, then a closing tag with the wrong name, then more correct-looking tags
#   cross   correct, then a crossing pair <x> <y> </x> </y> (counts per name do not see it)
#   extra   correct, then a closing tag with nothing open
#   left    correct, but the last few closing tags are cut off (tags left open at the end)
#   mix     any of the above
import random
import sys

args = sys.stdin.readline().split()
seed, t, mlo, mhi = map(int, args[:4])
mode = args[4]
k = int(args[5]) if len(args) > 5 else 6
rng = random.Random(seed)
POOL = ["sec", "poem", "ad", "note", "quiz", "pic", "b", "i", "story", "q", "joke", "art"][:k]


def nest(m):
    """A correct list of about m tokens (m even)."""
    out, st = [], []
    while len(out) + len(st) < m:
        if st and rng.random() < 0.45:
            out.append(f"</{st.pop()}>")
        else:
            n = rng.choice(POOL)
            st.append(n)
            out.append(f"<{n}>")
    while st:
        out.append(f"</{st.pop()}>")
    return out


def one(m, md):
    if md == "ok":
        return nest(m)
    if md == "deep":
        d = max(1, m // 2)
        names = [rng.choice(POOL) for _ in range(d)]
        toks = [f"<{x}>" for x in names] + [f"</{x}>" for x in reversed(names)]
        if rng.random() < 0.4 and len(POOL) > 1:
            j = rng.randrange(d, 2 * d)
            old = toks[j][2:-1]
            toks[j] = f"</{rng.choice([x for x in POOL if x != old])}>"
        return toks
    head = nest(max(0, m // 2 - m // 2 % 2))
    if md == "wrong":
        a = rng.choice(POOL)
        b = rng.choice([x for x in POOL if x != a]) if len(POOL) > 1 else a + "x"
        return head + [f"<{a}>", f"</{b}>"] + nest(max(0, m - len(head) - 2))
    if md == "cross":
        a, b = rng.sample(POOL, 2)
        return head + [f"<{a}>", f"<{b}>", f"</{a}>", f"</{b}>"] + nest(max(0, m - len(head) - 4))
    if md == "extra":
        return head + [f"</{rng.choice(POOL)}>"] + nest(max(0, m - len(head) - 1))
    if md == "left":
        toks = nest(max(2, m))
        cut = 0
        while cut < len(toks) and toks[-1 - cut][1] == "/" and cut < rng.randint(1, 4):
            cut += 1
        return toks[:len(toks) - max(1, cut)] if toks[-1][1] == "/" else toks
    return one(m, rng.choice(["ok", "deep", "wrong", "cross", "extra", "left"]))


print(t)
for _ in range(t):
    toks = one(rng.randint(mlo, mhi), mode)
    if not toks:
        toks = ["<b>", "</b>"]
    print(len(toks))
    print(" ".join(toks))
