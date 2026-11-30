import sys

# Wrong: counts only the letters of the words and forgets the single space that joins each word to the part,
# so a part seems shorter than it is and holds too many words.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for k in range(1, t + 1):
    words = lines[k].split()
    parts, length = 1, len(words[0])
    for w in words[1:]:
        if length + len(w) <= 160:
            length += len(w)
        else:
            parts += 1
            length = len(w)
    out.append(str(parts))
print("\n".join(out))
