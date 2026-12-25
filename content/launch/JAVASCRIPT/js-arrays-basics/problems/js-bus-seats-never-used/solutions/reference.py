import sys
t = sys.stdin.read().split()
n, q = int(t[0]), int(t[1])
state = {}
p = 2
for _ in range(q):
    kind, s = t[p], int(t[p + 1])
    p += 2
    if kind == "b":
        state[s] = int(t[p])
        p += 1
    else:
        state[s] = None
never = [str(s) for s in range(1, n + 1) if s not in state]
fares = [f for f in state.values() if f is not None]
print(" ".join(never) if never else "none")
print(len(state) - len(fares), len(fares), sum(fares))
print(len(state))
