import sys

# Wrong: keeps one list for all the shelves, so books from different shelves are mixed together.
data = sys.stdin.read().split()
s, q = int(data[0]), int(data[1])
books = []
out = []
pos = 2
for _ in range(q):
    kind, i = data[pos], int(data[pos + 1])
    pos += 2
    if kind == "add":
        books.append(int(data[pos]))
        pos += 1
    elif kind == "take":
        out.append(str(books.pop()) if books else "EMPTY")
    else:
        out.append(str(len(books)))
print("\n".join(out))
