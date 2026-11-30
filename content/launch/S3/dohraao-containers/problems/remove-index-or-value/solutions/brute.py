import sys

# Plainly correct: rebuild the list by hand for every command.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    op, x = data[pos], int(data[pos + 1])
    pos += 2
    if op == "drop-at":
        a = [a[j] for j in range(len(a)) if j != x - 1]
    else:
        new, done = [], False
        for w in a:
            if w == x and not done:
                done = True
            else:
                new.append(w)
        a = new
print(" ".join(map(str, a)) if a else "EMPTY")
