import sys

# Plainly correct: for every distinct word, count it by scanning the whole text. Then pick the
# best pair left again and again: the biggest count, the smallest word on a tie. O(n * d).
data = sys.stdin.read().split()
n = int(data[0])
text = data[1:1 + n]
distinct = []
for w in text:
    if w not in distinct:
        distinct.append(w)
pairs = [(w, sum(1 for x in text if x == w)) for w in distinct]
lines = []
while pairs:
    best = 0
    for i in range(1, len(pairs)):
        c, bc = pairs[i][1], pairs[best][1]
        if c > bc or (c == bc and pairs[i][0] < pairs[best][0]):
            best = i
    w, c = pairs.pop(best)
    lines.append(f"{w} {c}")
print("\n".join(lines))
