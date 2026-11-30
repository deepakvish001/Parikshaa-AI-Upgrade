import sys

# Brute force: split each version at the dots into a list of numbers, pad the shorter list
# with zeros, and compare the lists number by number.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a = [int(x) for x in data[1 + 2 * k].split(".")]
    b = [int(x) for x in data[2 + 2 * k].split(".")]
    while len(a) < len(b):
        a.append(0)
    while len(b) < len(a):
        b.append(0)
    answer = "SAME"
    for x, y in zip(a, b):
        if x != y:
            answer = "FIRST" if x > y else "SECOND"
            break
    out.append(answer)
print("\n".join(out))
