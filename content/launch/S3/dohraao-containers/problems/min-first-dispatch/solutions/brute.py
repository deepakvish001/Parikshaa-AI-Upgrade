import sys

# Plainly correct: keep the waiting parcels in a dict id -> t and, for every send, look at all
# of them. min with the key (t, id) picks the earliest deadline and, on a tie, the smaller id.
data = sys.stdin.read().split()
q = int(data[0])
waiting = {}
lines = []
pos = 1
for _ in range(q):
    op = data[pos]
    if op == "add":
        waiting[int(data[pos + 1])] = int(data[pos + 2])
        pos += 3
    elif op == "cancel":
        waiting.pop(int(data[pos + 1]), None)
        pos += 2
    else:
        pos += 1
        if waiting:
            pid = min(waiting, key=lambda i: (waiting[i], i))
            del waiting[pid]
            lines.append(str(pid))
        else:
            lines.append("IDLE")
print("\n".join(lines))
