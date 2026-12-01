import sys

# Brute force: keep the whole line in one list (oldest first) and only count how many of the
# oldest dabbas are in crate B right now. When crate B is empty and a dabba is asked for,
# every dabba in the line is in crate A, so all of them move.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
line = []
in_b = 0
moves = 0
res = []
for _ in range(q):
    if data[pos] == "+":
        line.append(int(data[pos + 1]))
        pos += 2
    else:
        pos += 1
        if not line:
            res.append("EMPTY")
            continue
        if in_b == 0:
            moves += len(line)
            in_b = len(line)
        res.append(str(line.pop(0)))
        in_b -= 1
res.append(str(moves))
print("\n".join(res))
