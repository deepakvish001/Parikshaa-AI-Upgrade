import sys

# Plainly correct: a Python list, and every rotation moves the first badge to the back 1 step at
# a time. Only k % size steps are made, because size steps bring the roster back to where it was.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
roster = [int(t) for t in data[2:2 + n]]
p = 2 + n
res = []
for _ in range(q):
    op = data[p]
    p += 1
    if op == "R":
        k = int(data[p])
        p += 1
        if roster:
            for _ in range(k % len(roster)):
                roster.append(roster.pop(0))
    elif op == "A":
        roster.append(int(data[p]))
        p += 1
    elif op == "F":
        res.append(str(roster[0]) if roster else "EMPTY")
    else:
        res.append(str(roster.pop(0)) if roster else "EMPTY")
print("\n".join(res))
