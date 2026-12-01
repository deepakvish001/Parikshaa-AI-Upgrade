import sys

# Brute force: store nothing by index; for every question walk the list
# from roll 1, counting, until we reach roll r.
data = sys.stdin.read().split()
n = int(data[0])
marks = [int(x) for x in data[1:1 + n]]
q = int(data[1 + n])
out = []
for k in range(q):
    r = int(data[2 + n + k])
    roll = 1
    for m in marks:
        if roll == r:
            out.append(str(m))
        roll += 1
print("\n".join(out))
