import sys

# Brute force: keep the slips in a list and add up the top k slips on every question.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
slips = []
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    if c == "+":
        slips.append(int(data[pos]))
        pos += 1
    elif c == "-":
        if slips:
            slips.pop()
    else:
        k = int(data[pos])
        pos += 1
        total = 0
        for i in range(len(slips) - 1, max(-1, len(slips) - 1 - k), -1):
            total += slips[i]
        out.append(str(total))
print("\n".join(out))
