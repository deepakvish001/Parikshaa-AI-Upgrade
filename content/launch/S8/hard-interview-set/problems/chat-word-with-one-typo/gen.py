import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m letters [mode]. mode: morse (Thue-Morse text and its complement as the
# word, which breaks hashing modulo 2^64), tail (only the last start fits), two (every
# start has exactly two wrong letters).
n, m, letters = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
if mode:
    x, y = rng.sample("abcdefgh", 2)
    if mode == "morse":
        text = "".join(y if bin(i).count("1") % 2 else x for i in range(n))
        word = "".join(x if c == y else y for c in text[:m])
    elif mode == "tail":
        text = x * (n - 1) + y
        word = x * (m - 2) + y + y
    else:
        text = x * n
        w = [x] * m
        for at in rng.sample(range(m), 2):
            w[at] = y
        word = "".join(w)
    print(text)
    print(word)
    sys.exit()
abc = "abcdefgh"[:letters]
text = "".join(rng.choice(abc) for _ in range(n))
if m <= n and rng.random() < 0.7:
    at = rng.randint(0, n - m)
    word = list(text[at:at + m])
    word[rng.randrange(m)] = rng.choice(abc)
    word = "".join(word)
else:
    word = "".join(rng.choice(abc) for _ in range(m))
print(text)
print(word)
