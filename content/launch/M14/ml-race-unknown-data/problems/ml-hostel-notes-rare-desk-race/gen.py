import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def make_case(seed, kind, n, k, m):
    r = random.Random(seed)
    seen = set()

    def word():
        while True:
            w = "".join(r.choice("bdgjklmnprst") + r.choice("aeiou") for _ in range(r.choice([2, 2, 3])))
            if w not in seen:
                seen.add(w)
                return w

    common = [word() for _ in range(40)]
    often = [1 / (i + 2) for i in range(40)]
    topic = [[word() for _ in range(8 if kind == 1 else 30)] for _ in range(k)]
    names = list(range(k))
    r.shuffle(names)
    ratio = 0.7 if kind == 1 else 0.33 if kind == 2 else 0.42
    share = [ratio ** i for i in range(k)]
    own = 0.6 if kind == 1 else 0.36

    def notes(count, least):
        size = [max(least, int(count * s / sum(share))) for s in share]
        size[0] += count - sum(size)
        who = [c for c in range(k) for _ in range(size[c])]
        r.shuffle(who)
        out = []
        for c in who:
            text = []
            for _ in range(10 if kind == 3 else r.randint(6, 14)):
                u = r.random()
                if u < own:
                    text.append(r.choice(topic[c]))
                elif u < own + (0.14 if kind == 3 else 0.08):
                    text.append(r.choice(topic[r.randrange(k)]))
                else:
                    text.append(r.choices(common, often)[0])
            out.append((names[c], " ".join(text)))
        return out

    old, new = notes(n, 4), notes(m, 3)
    return ["%d %s" % p for p in old] + [p[1] for p in new], [p[0] for p in new]


seed, t, kind, n, k, m = A[:6]
print(t)
for _ in range(t):
    q = rng.choice([0, 2, 3]) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), q, n, k, m)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
