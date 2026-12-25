import sys

def friendly(t):
    return "%s x%d (room %d)" % (t[0], t[2], t[1])

def exact(t):
    return "LostItem(%r, %d, %d)" % (t[0], t[1], t[2])

def box_line(box):
    return "[" + ", ".join(map(exact, box)) + "]"

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    box = []
    for s in lines[1:n + 1]:
        a, b, c = s.split("|")
        box.append([a, int(b), int(c)])
    for k in range(q):
        p = lines[n + 1 + k].split()
        if p[0] == "B":
            print(box_line(box))
            continue
        t = box[int(p[1]) - 1]
        if p[0] == "S":
            print(friendly(t))
        elif p[0] == "R":
            print(exact(t))
        elif p[0] == "F":
            print(friendly(t) + " / " + exact(t))
        else:
            t[2] += int(p[2])
    print(box_line(box))

main()
