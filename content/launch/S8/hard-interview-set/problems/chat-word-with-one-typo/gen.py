import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, letters = A[1], A[2], A[3]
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
