import sys

# Bug: the key is (length, start, name), so the levels are in the wrong order. A short event that
# starts late is listed before a long event that starts early.
data = sys.stdin.buffer.read().split()
n = int(data[0])
rows = []
for i in range(n):
    s, e = int(data[1 + 3 * i]), int(data[2 + 3 * i])
    rows.append((e - s, s, data[3 + 3 * i].decode()))
rows.sort()
sys.stdout.write("\n".join(name for _, _, name in rows) + "\n")
