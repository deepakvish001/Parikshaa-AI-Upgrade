import sys

lines = sys.stdin.read().split("\n")
q = int(lines[0])
ran = 0
books = set()
for line in lines[1:q + 1]:
    words = line.split()
    named = {"days": "7"}
    order = ["member", "book", "days"]
    good = True
    pos = 0
    for w in words[1:]:
        if "=" in w:
            key, value = w.split("=")
        else:
            key, value = order[pos], w
            pos += 1
        named[key] = value
        digits = value[1:] if value[0] == "-" else value
        if not digits.isdigit() or int(value) <= 0:
            good = False
    if not good:
        print("rejected")
        continue
    ran += 1
    m, b, d = int(named["member"]), int(named["book"]), int(named["days"])
    if words[0] == "issue":
        books.add(b)
        print("issued", b, "to", m)
    else:
        print("renewed", b, "for", m, "by", d)
print("ran", ran, "out", len(books))
