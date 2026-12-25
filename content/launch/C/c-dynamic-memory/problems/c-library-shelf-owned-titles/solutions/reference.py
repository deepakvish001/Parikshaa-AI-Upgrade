import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    shelf = []
    back = []
    out = []
    for line in lines[1:q + 1]:
        p = line.split()
        if p[0] == "1":
            shelf.append(p[1])
        elif p[0] == "2":
            shelf[int(p[1])] = p[2]
        elif p[0] == "3":
            i = int(p[1])
            last = shelf.pop()
            if i < len(shelf):
                shelf[i] = last
        elif p[0] == "4":
            back = list(shelf)
        else:
            i = int(p[1])
            old = back[i] if i < len(back) else "-"
            out.append(f"{shelf[i]} {old} {len(shelf) + len(back)}")
    out.append("held 0")
    print("\n".join(out))


main()
