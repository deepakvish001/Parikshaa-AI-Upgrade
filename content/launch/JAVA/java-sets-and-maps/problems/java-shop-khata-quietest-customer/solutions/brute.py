import sys
lines = sys.stdin.read().split("\n")
book = []
for line in lines[1:int(lines[0]) + 1]:
    p = line.split()
    op = p[0]
    if op == "quiet":
        got = ["%s:%d" % (a, b) for a, b in book[:int(p[1])]]
        print(" ".join(got) if got else "empty")
        continue
    if op == "close":
        if book:
            a, b = book.pop(0)
            print("%s:%d" % (a, b))
        else:
            print("-")
        continue
    at = -1
    for i in range(len(book)):
        if book[i][0] == p[1]:
            at = i
    if op == "has":
        print("yes" if at >= 0 else "no")
    elif op == "add":
        row = book.pop(at) if at >= 0 else [p[1], 0]
        row[1] += int(p[2])
        book.append(row)
    elif at >= 0:
        row = book.pop(at)
        book.append(row)
        print(row[1])
    else:
        print(-1)
