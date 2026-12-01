import sys

# No sort at all: pick the best remaining student again and again, comparing 2 students
# with the rules exactly as the statement words them. O(n^2), fine for small lists.


def better(s, u):
    # True if student s comes before student u.
    rs, xs, ys = s
    ru, xu, yu = u
    if xs + ys != xu + yu:
        return xs + ys > xu + yu
    if min(xs, ys) != min(xu, yu):
        return min(xs, ys) > min(xu, yu)
    return rs < ru


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    left = []
    for i in range(n):
        left.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    if n > 3000:
        sys.exit("brute: list too long")
    order = []
    while left:
        best = 0
        for j in range(1, len(left)):
            if better(left[j], left[best]):
                best = j
        order.append(str(left[best][0]))
        left.pop(best)
    out.append(" ".join(order))
print("\n".join(out))
