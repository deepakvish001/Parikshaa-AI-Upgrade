import sys

# Brute force: two Python lists, one per person, and the shelf is full when their
# lengths add up to cap. Correct, but it hides the shared array.
data = sys.stdin.read().split()
cap, q = int(data[0]), int(data[1])
books = {"A": [], "B": []}
out = []
i = 2
for _ in range(q):
    cmd, who = data[i], data[i + 1]
    i += 2
    if cmd == "put":
        x = int(data[i])
        i += 1
        if len(books["A"]) + len(books["B"]) == cap:
            out.append("FULL")
        else:
            books[who].append(x)
            out.append("OK")
    else:
        out.append(str(books[who].pop()) if books[who] else "EMPTY")
print("\n".join(out))
