import sys

data = sys.stdin.read().split()
books = {}
p = 2
while p < len(data):
    op, seat = data[p], data[p + 1]
    p += 2
    if op == "n":
        books.pop((seat, "1"), None)
        books.pop((seat, "2"), None)
        print("new", seat)
        continue
    balls = books.setdefault((seat, data[p]), [])
    p += 1
    if op == "a":
        balls.append(int(data[p]))
        p += 1
    elif op == "u" and balls:
        balls.pop()
    elif op == "c":
        balls.clear()
    print(len(balls), sum(balls))
