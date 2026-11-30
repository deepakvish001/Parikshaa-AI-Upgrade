import sys


# Wrong: counts 'y' and 'Y' as vowels, but in this problem y is a consonant.
def count_vowels(w):
    v = 0
    for c in w:
        if c.lower() in "aeiouy":
            v += 1
    return v


data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in data[1:1 + t]:
    v = count_vowels(w)
    out.append(f"{v} {len(w) - v}")
print("\n".join(out))
