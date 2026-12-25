import bisect
import sys


# Write the class Shelf with put(w), take(w), between(low, high) and lighter(w).
class Shelf:
    def __init__(self):
        pass
~     def put(self, w):
        pass
~     def take(self, w):
        return False
~     def between(self, low, high):
        return 0
~     def lighter(self, w):
        return 0


def main():
    lines = sys.stdin.read().split("\n")
    shelves = [Shelf(), Shelf()]
    out = []
    for line in lines[1:1 + int(lines[0])]:
        p = line.split()
        s = shelves[int(p[0])]
        values = [int(x) for x in p[2:]]
        if p[1] == "put":
            s.put(*values)
        elif p[1] == "take":
            out.append("yes" if s.take(*values) else "no")
        elif p[1] == "between":
            out.append(str(s.between(*values)))
        else:
            out.append(str(s.lighter(*values)))
    print("\n".join(out))


main()
