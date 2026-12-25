import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
wide = ["🎬", "🎉", "🪔", "🎭", "🎆", "🥁", "🎥", "🌟", "😀"]
narrow = ["⭐", "✨", "☕"]
plain = list("abcXYZ019!?.-")
pools = {"mix": wide + narrow + plain, "plain": plain, "emoji": wide, "narrow": narrow + plain, "one": wide + plain, "big": wide + plain + narrow}
pool = pools[kind]
t = 500 if kind == "big" else rng.randint(1, 6)
print(t)
for _ in range(t):
    words = []
    for _ in range(1 if kind == "one" else rng.randint(1, 6 if kind == "big" else 4)):
        words.append("".join(rng.choice(pool) for _ in range(rng.randint(1, 14 if kind == "big" else 5))))
    text = " ".join(words)
    while len(text.encode("utf-16-le")) // 2 > 200:
        text = text[:-1].strip()
    print(text)
