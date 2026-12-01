import sys

# Brute force: a Python list used as the rack, with len() for the count.
data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
rack = []
out = []
i = 2
for _ in range(q):
    cmd = data[i]
    i += 1
    if cmd == "put":
        x = int(data[i])
        i += 1
        if len(rack) == cap:
            out.append("FULL")
        else:
            rack.append(x)
            out.append("OK")
    elif cmd == "take":
        out.append(str(rack.pop()) if rack else "EMPTY")
    else:
        out.append(str(rack[-1]) if rack else "EMPTY")
print("\n".join(out))
