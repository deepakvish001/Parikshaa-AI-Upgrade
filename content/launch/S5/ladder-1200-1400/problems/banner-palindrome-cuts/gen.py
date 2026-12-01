# Args: seed n alpha [mode]. Prints one banner word of length n.
# Modes: random (letters from the first `alpha` letters), same (one letter repeated),
#        mirror (a random palindrome, so long pieces exist), ends (blocks like "abca" whose
#        first and last letters match but that are not palindromes), blocks (runs of equal letters).
import random
import sys

args = sys.stdin.readline().split()
seed, n, alpha = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]

if mode == "same":
    s = rng.choice(letters) * n
elif mode == "mirror":
    half = [rng.choice(letters) for _ in range((n + 1) // 2)]
    s = "".join(half + half[: n // 2][::-1])
elif mode == "ends":
    out = []
    while len(out) < n:
        a, b, c = rng.sample(letters, 3)
        out += [a, b, c, a] if rng.random() < 0.6 else [a, a, b]
    s = "".join(out[:n])
elif mode == "blocks":
    out = []
    while len(out) < n:
        out += [rng.choice(letters)] * rng.randint(1, 4)
    s = "".join(out[:n])
else:
    s = "".join(rng.choice(letters) for _ in range(n))
print(s)
