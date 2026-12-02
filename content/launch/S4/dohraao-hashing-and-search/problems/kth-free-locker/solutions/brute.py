import sys

# Plainly correct: for each question, start with the guess x = k (the k-th number if nothing were
# taken) and walk the taken lockers in increasing order, each once. Every taken locker at or below
# the guess pushes the guess 1 further. O(n) per question.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
taken = sorted(set(int(x) for x in data[2:2 + n]))
out = []
for j in range(q):
    x = int(data[2 + n + j])
    for t in taken:
        if t <= x:
            x += 1
        else:
            break
    out.append(x)
print("\n".join(map(str, out)))
