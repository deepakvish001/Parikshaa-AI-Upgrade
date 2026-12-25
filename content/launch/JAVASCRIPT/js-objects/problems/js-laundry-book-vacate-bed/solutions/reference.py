import sys

lines = sys.stdin.read().split("\n")
q = int(lines[0])
book = {}
for row in lines[1:q + 1]:
    part = row.split()
    kind, bed = part[0], part[1]
    if kind == "list":
        book.setdefault(bed, "waiting")
    elif kind == "count":
        book[bed] = part[2]
    elif kind == "leave":
        book.pop(bed, None)
    else:
        print(book.get(bed, "gone"))
print("beds", len(book))
