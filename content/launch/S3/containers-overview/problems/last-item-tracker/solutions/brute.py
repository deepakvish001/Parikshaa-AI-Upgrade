import sys

# Plainly correct, O(q^2): keep the full history of entries with a flag "still in the log".
# undo searches backwards for the newest entry still in the log; last does the same search.
data = sys.stdin.read().split()
q = int(data[0])
history = []
alive = []
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == "add":
        history.append(int(data[pos]))
        alive.append(True)
        pos += 1
    else:
        j = len(history) - 1
        while j >= 0 and not alive[j]:
            j -= 1
        if op == "undo":
            if j >= 0:
                alive[j] = False
        else:
            out.append(str(history[j]) if j >= 0 else "EMPTY")
print("\n".join(out))
