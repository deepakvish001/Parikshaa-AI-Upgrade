import sys

# Plainly correct: a list of [name, count] pairs, searched from the start every time.
# kinds counts the pairs whose count is at least 1.
data = sys.stdin.read().split()
q = int(data[0])
pairs = []
lines = []
p = 1


def find(t):
    for pair in pairs:
        if pair[0] == t:
            return pair
    pair = [t, 0]
    pairs.append(pair)
    return pair


for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == "kinds":
        lines.append(str(sum(1 for pair in pairs if pair[1] >= 1)))
        continue
    t = data[p]
    p += 1
    pair = find(t)
    if cmd == "ask":
        lines.append(str(pair[1]))
        continue
    x = int(data[p])
    p += 1
    if cmd == "give":
        pair[1] += x
    else:
        got = min(pair[1], x)
        pair[1] -= got
        lines.append(str(got))
print("\n".join(lines))
