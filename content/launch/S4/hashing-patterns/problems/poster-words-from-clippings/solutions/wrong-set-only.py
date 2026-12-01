import sys

# Mistake: only checks that each headline word appears somewhere in the newspaper, with a set.
# A word that the headline needs 3 times but the newspaper has once still passes.
data = sys.stdin.buffer.read().split()
n = int(data[0])
paper = set(data[1:1 + n])
m = int(data[1 + n])
for w in data[2 + n:2 + n + m]:
    if w not in paper:
        print("NO", w.decode())
        break
else:
    print("YES")
