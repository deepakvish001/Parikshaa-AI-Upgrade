import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
SHORT = ["rs", "tbsp", "tsp", "no", "dr", "gm", "min", "approx"]
WORDS = ["Aata", "gundho", "namak", "ghee", "Phir", "ruko", "2", "10", "cup", "paani", "dal", "tel", "Kya", "hai", "pakao", "dheemi", "aanch", "par", "kursno", "doors"]
DANDA = "\\u0964"
out = [str(t)]
for _ in range(t):
    m = size if kind in ("full", "letters", "dots") else rng.randint(1, size)
    forms = rng.sample(SHORT, rng.randint(0, len(SHORT)))
    if kind == "full":
        forms = SHORT
    if kind == "raw":
        forms = rng.sample(["a", "b", "ab", "ba", "aa"], rng.randint(0, 4))
        s = "".join(rng.choice(["a", "b", "A", "1", "2", ".", ".", ".", "?", "!", DANDA, " ", "-", ",", "("]) for _ in range(m))
    elif kind == "letters":
        s = "a" * m + ". " + "Rs. " * 3 + "b" * m
    elif kind == "dots":
        s = "1.5 a. " * (m // 7) + "." * (m // 2) + "x"
    else:
        bits = []
        for _ in range(m):
            r = rng.random()
            if r < 0.12 and forms:
                f = rng.choice(forms)
                w = rng.choice([f, f.upper(), f[0].upper() + f[1:], "k" + f, "5" + f]) + "."
            elif r < 0.2:
                w = "%d.%d" % (rng.randint(0, 99), rng.randint(0, 99))
            elif r < 0.25:
                w = rng.choice(["-", "'", "(", ")", "- -"])
            else:
                w = rng.choice(WORDS)
            r = rng.random()
            if r < 0.2:
                w += rng.choice([".", ".", "?", "!", DANDA, "...", "?!", " .", ". .", "." + rng.choice(WORDS)])
            elif r < 0.3:
                w += rng.choice([",", ";", ":", ")", ",1"])
            bits.append(w)
        s = " ".join(bits)
    s = " ".join(s.split()) or "."
    out += [" ".join([str(len(forms))] + forms), s]
print("\n".join(out))
