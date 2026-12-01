import sys

# Wrong: the rack is a growing list, and push never checks the capacity.
# Every put prints OK, even when the rack already holds cap plates.
data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
a = []
out = []
i = 2
for _ in range(q):
    cmd = data[i]
    i += 1
    if cmd == "put":
        a.append(int(data[i]))
        i += 1
        out.append("OK")
    elif cmd == "take":
        out.append(str(a.pop()) if a else "EMPTY")
    else:
        out.append(str(a[-1]) if a else "EMPTY")
print("\n".join(out))
