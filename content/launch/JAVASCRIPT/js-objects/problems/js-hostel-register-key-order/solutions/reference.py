import sys

lines = sys.stdin.read().split("\n")
q = int(lines[0])
book = {}
for row in lines[1:q + 1]:
    part = row.split()
    if part[0] == "add":
        book[part[1]] = book.get(part[1], 0) + int(part[2])
    else:
        book.pop(part[1], None)


def is_number(s):
    return s.isdigit() and str(int(s)) == s


first = sorted((k for k in book if is_number(k)), key=int)
rest = [k for k in book if not is_number(k)]
print(" ".join(f"{k}:{book[k]}" for k in first + rest) or "empty")
