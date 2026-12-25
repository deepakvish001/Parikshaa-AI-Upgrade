import sys

d = sys.stdin.read().split()
p = 1
for _ in range(int(d[0])):
    m, b = int(d[p]), int(d[p + 1])
    p += 2
    slips = [(d[p + 2 * i], d[p + 2 * i + 1]) for i in range(m)]
    p += 2 * m
    books = [(d[p + 3 * i], d[p + 3 * i + 1], d[p + 3 * i + 2]) for i in range(b)]
    p += 3 * b
    lines = []
    found = 0
    for slip, book in slips:
        row = (slip, "UNKNOWN", "-1")
        for key, title, shelf in books:
            if key == book:
                row = (slip, title, shelf)
                found += 1
        lines.append(" ".join(row))
    print(found)
    print("\n".join(lines))
