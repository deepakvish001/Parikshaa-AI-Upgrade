import sys

# Brute force: keep every order with its state, and scan them all on every serve and count.
data = sys.stdin.read().split()
q = int(data[0])
amount, state = [0], [None]
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == "a":
        amount.append(int(data[pos]))
        state.append("active")
        pos += 1
    elif op == "c":
        oid = int(data[pos])
        pos += 1
        if state[oid] == "active":
            state[oid] = "cancelled"
    elif op == "s":
        live = [i for i in range(1, len(state)) if state[i] == "active"]
        if not live:
            out.append("EMPTY")
        else:
            best = min(live, key=lambda i: (-amount[i], i))
            state[best] = "served"
            out.append(str(best))
    else:
        out.append(str(sum(1 for s in state if s == "active")))
print("\n".join(out))
