import sys

# Wrong (too slow): correct rules, but each eviction scans every tray on the counter to
# find the least recently used one of the right class: O(c) per eviction.
data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
val, cls_of, last = {}, {}, {}
clock = 0
out = []
pos = 2
for _ in range(q):
    clock += 1
    if data[pos] == "get":
        key = int(data[pos + 1])
        pos += 2
        if key in val:
            last[key] = clock
            out.append(str(val[key]))
        else:
            out.append("-1")
    else:
        key, value, cls = int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        if key not in val and len(val) == cap:
            best1 = best2 = None
            for k in val:
                if cls_of[k] == 1:
                    if best1 is None or last[k] < last[best1]:
                        best1 = k
                elif best2 is None or last[k] < last[best2]:
                    best2 = k
            victim = best1 if best1 is not None else best2
            del val[victim], cls_of[victim], last[victim]
        val[key] = value
        cls_of[key] = cls
        last[key] = clock
print("\n".join(out))
