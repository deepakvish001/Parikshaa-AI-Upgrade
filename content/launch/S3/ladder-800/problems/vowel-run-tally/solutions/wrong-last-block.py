import sys

# Measures a block only when a consonant ends it. A block at the very end of the word,
# like the "a" of "banana" or the whole word "a", is never measured or counted.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in range(1, t + 1):
    s = data[w]
    blocks = best = cur = 0
    for ch in s:
        if ch in "aeiou":
            cur += 1
        else:
            if cur > 0:
                blocks += 1
                best = max(best, cur)
            cur = 0
    out.append(f"{blocks} {best}")
sys.stdout.write("\n".join(out) + "\n")
