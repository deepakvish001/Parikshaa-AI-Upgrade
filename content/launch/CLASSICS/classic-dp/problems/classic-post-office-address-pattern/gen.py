import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = {"two": "ab", "three": "abc", "many": "abcdefghij", "dot": "ab", "miss": "ab", "allstar": "a", "tail": "a", "head": "a"}.get(kind, "ab")


def made(length):
    text, pat = [], []
    while len(text) < length:
        sign = rng.choice(letters + ".")
        if rng.random() < (0.5 if kind != "dot" else 0.8):
            take = rng.randint(0, 3)
            pat.append(sign + "*")
        else:
            take = 1
            pat.append(sign)
        for _ in range(take):
            if len(text) < length:
                text.append(rng.choice(letters) if sign == "." else sign)
            else:
                break
        if take == 1 and not pat[-1].endswith("*") and len(text) == 0:
            text.append(rng.choice(letters))
    return "".join(text), "".join(pat)[:1000]


if kind == "allstar":
    text = "a" * n
    pat = "a*" * ((n - 2) // 2) + "b"
elif kind == "tail":
    text = "a" * n
    pat = ".*a*" * ((n - 2) // 4) + "ab"
elif kind == "head":
    text = "a" * (n - 1) + "b"
    pat = "a*" * ((n - 2) // 2) + "b"
else:
    text, pat = made(n)
    if kind == "miss":
        p = rng.randrange(len(text))
        text = text[:p] + "c" + text[p + 1:]
    elif rng.random() < 0.25:
        p = rng.randrange(len(text))
        text = text[:p] + rng.choice(letters) + text[p + 1:]
print(text)
print(pat)
