import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, sig = A[1], A[2], A[3]
letters = "ab"


def text(k, alpha="ab"):
    return "".join(rng.choice(alpha) for _ in range(k))


def worth(words, tape):
    total = 0
    for w, v in words:
        i = tape.find(w)
        while i >= 0:
            total += v
            i = tape.find(w, i + 1)
    return total


def some(count, longest, alpha, top):
    seen = {}
    for _ in range(count):
        seen[text(rng.randint(1, longest), alpha)] = rng.randint(1, top)
    return list(seen.items())


need = None
if kind == "small":
    tape = text(n)
    words = some(sig, 4, "ab", 5)
elif kind == "unit":
    tape = text(n)
    words = [(w, 1) for w, _ in some(sig, 3, "ab", 1)]
elif kind == "long":
    tape = text(n, "aab")
    words = some(sig, 8, "aab", 9)
    words += [(tape[n // 3:n // 3 + n // 2 + 1], 7)]
    words = list(dict(words).items())
elif kind == "nested":
    tape = "a" * n
    words = [("a" * i, rng.randint(1, 9)) for i in range(1, sig + 1)]
elif kind == "chars":
    tape = text(n, "abc")
    words = [("a", 3), ("b", 1), ("ca", 4), ("abc", 9)][:sig]
elif kind == "none":
    tape = text(n)
    words = some(sig, 3, "ab", 5) + [("c", 9)]
    need = worth(words, tape) + 1
elif kind == "whole":
    tape = text(n)
    words = some(sig, 3, "ab", 5) + [(tape[:1], 6)]
    words = list(dict(words).items())
    need = max(1, worth(words, tape))
elif kind == "random":
    tape = text(n, "abcdefgh"[: sig])
    seen = {}
    used = 0
    for _ in range(30000):
        if used > 98000:
            break
        length = rng.randint(1, 30)
        if rng.random() < 0.5:
            start = rng.randrange(n - 20)
            w = tape[start:start + length]
        else:
            w = text(length, "abcdefgh"[: sig])
        if w not in seen:
            seen[w] = rng.randint(1, 10**6)
            used += length
    words = list(seen.items())
    need = rng.randint(10**7, 10**9)
elif kind == "chain":
    tape = "a" * n
    words = []
    used, i = 0, 1
    while used + i <= 100000:
        words.append(("a" * i, 10**6))
        used += i
        i += 1
    need = sig * 10**10
elif kind == "giant":
    tape = "a" * n
    words = [("a" * 99999, 10**6), ("a", 1)]
    need = sig
elif kind == "zigzag":
    tape = ("ab" * n)[:n]
    words = [(("ab" * 50000)[:49999], 5), (("ba" * 50000)[:49999], 3), ("b", 1)]
    need = sig
elif kind == "comb":
    tape = "a" * (n - 1) + "b"
    words = [("a" * 90000, 1), ("b", 10**6), ("a" * 500 + "b", 10**6)]
    need = sig
else:
    tape = "a" * n
    words = [("a" * 70000, 10**6), ("a" * 20000, 999999), ("a" * 9000, 10**6), ("aaa", 1), ("aa", 2)]
    need = sig
if need is None:
    whole = worth(words, tape)
    need = rng.randint(1, max(1, whole))
    if rng.random() < 0.4:
        need = rng.randint(1, max(1, whole // 4))
rng.shuffle(words)
print(len(words), need)
for w, v in words:
    print(w, v)
print(tape)
