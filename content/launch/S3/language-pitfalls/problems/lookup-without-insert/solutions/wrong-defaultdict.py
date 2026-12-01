import sys
from collections import defaultdict

# Bug: a defaultdict(int) behaves like C++ map[]: reading score[w] for a missing word ADDS it
# with 0. Every query answer is right (no word has 0 points), but the final size and ranking
# include the phantom words.
data = sys.stdin.buffer.read().split()
n, q, k = int(data[0]), int(data[1]), int(data[2])
score = defaultdict(int)
pos = 3
for _ in range(n):
    score[data[pos].decode()] = int(data[pos + 1])
    pos += 2
out = []
for j in range(q):
    s = score[data[pos + j].decode()]
    out.append("unknown" if s == 0 else str(s))
ranked = sorted(score, key=lambda x: (-score[x], x))
out.append(" ".join([str(len(score))] + ranked[:k]))
sys.stdout.write("\n".join(out) + "\n")
