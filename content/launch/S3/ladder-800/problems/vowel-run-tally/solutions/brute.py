import sys

# Plainly correct: for every position that starts a block (a vowel with no vowel just
# before it), walk right to the end of the block and measure it.

data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in range(1, t + 1):
    s = data[w]
    lengths = []
    for i in range(len(s)):
        if s[i] in "aeiou" and (i == 0 or s[i - 1] not in "aeiou"):
            j = i
            while j < len(s) and s[j] in "aeiou":
                j += 1
            lengths.append(j - i)
    out.append(f"{len(lengths)} {max(lengths) if lengths else 0}")
print("\n".join(out))
