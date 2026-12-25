import sys

data = sys.stdin.read().split()
book = []
pos = 1
for _ in range(int(data[0])):
    cmd, name = data[pos], data[pos + 1]
    pos += 2
    row = None
    for item in book:
        if item[0] == name:
            row = item
            break
    if cmd == "buy":
        if row is None:
            book.append([name, int(data[pos])])
        else:
            row[1] += int(data[pos])
        pos += 1
    elif cmd == "use":
        if row is not None and row[1] > 0:
            row[1] -= 1
            print("yes")
        else:
            print("no")
    else:
        print(-1 if row is None else row[1])
book.sort()
print(len(book))
for name, c in book:
    print(name, c)
