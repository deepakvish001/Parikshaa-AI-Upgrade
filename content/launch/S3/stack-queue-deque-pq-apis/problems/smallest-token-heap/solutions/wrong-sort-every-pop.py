import sys

# Bug (speed): the answers are right, but every pop sorts the whole list again (largest first)
# and takes the last value. With 5 * 10^4 values waiting and 5 * 10^4 pops that is far too
# slow; a heap answers each pop in O(log n).
data = sys.stdin.buffer.read().split()
q = int(data[0])
box = []
lines = []
p = 1
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == b"push":
        box.append(int(data[p]))
        p += 1
    elif box:
        box.sort(reverse=True)
        lines.append(str(box.pop()))
    else:
        lines.append("EMPTY")
sys.stdout.write("\n".join(lines) + "\n")
