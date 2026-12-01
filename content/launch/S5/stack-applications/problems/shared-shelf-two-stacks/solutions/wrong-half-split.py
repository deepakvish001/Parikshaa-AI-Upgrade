import sys

# Wrong: splits the shelf into two fixed halves, (cap + 1) // 2 slots for Aman and the rest
# for Bilal. When one of them needs more than his half while the other half is still free,
# it says FULL although the shelf has room.
data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
limit = {"A": (cap + 1) // 2, "B": cap // 2}
books = {"A": [], "B": []}
out = []
i = 2
for _ in range(q):
    cmd, who = data[i], data[i + 1]
    i += 2
    if cmd == "put":
        x = int(data[i])
        i += 1
        if len(books[who]) == limit[who]:
            out.append("FULL")
        else:
            books[who].append(x)
            out.append("OK")
    else:
        out.append(str(books[who].pop()) if books[who] else "EMPTY")
print("\n".join(out))
