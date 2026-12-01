# A slow but plain model: keep the items in a Python list in queue order, and rebuild the raw slots
# from the rules (front, growths) only when needed. Growth happens when a push finds len(items) == cap.
import sys

data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
items = []      # queue order
front = 0       # slot of items[0]
copies = 0
out = []
p = 2
for _ in range(q):
    if data[p] == "P":
        x = int(data[p + 1])
        p += 2
        if len(items) == cap:
            copies += len(items)
            cap *= 2
            front = 0
        items.append(x)
    else:
        p += 1
        if items:
            out.append(str(items.pop(0)))
            front = (front + 1) % cap
        else:
            out.append("EMPTY")
raw = ["."] * cap
for i, v in enumerate(items):
    raw[(front + i) % cap] = str(v)
out.append(f"{cap} {front} {copies}")
out.append(" ".join(raw))
print("\n".join(out))
