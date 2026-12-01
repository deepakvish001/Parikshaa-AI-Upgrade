import sys

# Plainly correct: keep every value in a list, and for each median sort a copy and take the
# value at index (k - 1) // 2. O(q * k log k), for the small tests only.
data = sys.stdin.read().split()
q = int(data[0])
book = []
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    if op == "median":
        pos += 1
        if not book:
            out.append("EMPTY")
        else:
            s = sorted(book)
            out.append(str(s[(len(s) - 1) // 2]))
        continue
    x = int(data[pos + 1])
    pos += 2
    if op == "add":
        book.append(x)
    else:
        book.remove(x)
print("\n".join(out))
