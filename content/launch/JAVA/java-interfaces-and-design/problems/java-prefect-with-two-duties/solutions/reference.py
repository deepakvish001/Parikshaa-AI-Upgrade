import sys


def main():
    lines = sys.stdin.read().split("\n")
    _, gate, room = lines[0].split()
    rings = {"1": 0, "2": 0}
    seen = {"1": [], "2": []}
    for text in lines[1:int(lines[0].split()[0]) + 1]:
        w = text.split()
        p = w[1]
        if w[0] == "R":
            rings[p] += 1
            print(rings[p])
        elif w[0] == "M":
            if w[2] in seen[p]:
                print("again", len(seen[p]))
            else:
                seen[p].append(w[2])
                print("new", len(seen[p]))
        else:
            print("bell@" + gate + "+register@" + room, rings[p], len(seen[p]))


main()
