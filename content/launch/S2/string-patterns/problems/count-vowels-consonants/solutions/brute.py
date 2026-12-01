import sys

# Brute force: make the word small, then count each of the five vowels separately.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in data[1:1 + t]:
    small = w.lower()
    v = small.count("a") + small.count("e") + small.count("i") + small.count("o") + small.count("u")
    out.append(f"{v} {len(w) - v}")
print("\n".join(out))
