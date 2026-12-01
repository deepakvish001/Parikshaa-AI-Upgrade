import sys

# Plainly correct: keep the newspaper as a list; for each headline word in order, look for a copy
# in the list and remove it. The first word with no copy left is printed.
data = sys.stdin.read().split()
n = int(data[0])
paper = data[1:1 + n]
m = int(data[1 + n])
head = data[2 + n:2 + n + m]
for w in head:
    if w in paper:
        paper.remove(w)
    else:
        print("NO", w)
        break
else:
    print("YES")
