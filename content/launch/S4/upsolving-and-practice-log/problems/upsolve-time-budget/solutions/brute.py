import sys

# Plainly correct: for each budget, sort the times and take the shortest problems one by one
# while they still fit.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
t = [int(x) for x in data[2:2 + n]]
out = []
for j in range(q):
    b = int(data[2 + n + j])
    cnt, used = 0, 0
    for x in sorted(t):
        if used + x > b:
            break
        used += x
        cnt += 1
    out.append(f"{cnt} {used}")
print("\n".join(out))
