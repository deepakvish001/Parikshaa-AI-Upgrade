import sys

# Brute force: keep the full history as a list of actions and a pointer "done" to how many
# are in effect. undo moves the pointer back, redo forward, a new action cuts the list at the
# pointer. After every command, add up the actions in effect from scratch: O(q) per command.
data = sys.stdin.read().split()
q = int(data[0])
hist = []
done = 0
out = []
i = 1
for _ in range(q):
    cmd = data[i]
    i += 1
    if cmd in ("run", "out"):
        a = int(data[i]) if cmd == "run" else -1
        if cmd == "run":
            i += 1
        hist = hist[:done] + [a]
        done += 1
    elif cmd == "undo":
        done = max(0, done - 1)
    else:
        done = min(len(hist), done + 1)
    s = sum(a for a in hist[:done] if a >= 0)
    w = sum(1 for a in hist[:done] if a < 0)
    out.append(f"{s}/{w}")
print("\n".join(out))
