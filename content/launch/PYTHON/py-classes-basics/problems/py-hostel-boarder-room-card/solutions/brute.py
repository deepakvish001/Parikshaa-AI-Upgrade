import sys

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    names = []
    rooms = []
    count = []
    for k in range(n):
        a, b = lines[1 + k].split()
        names.append(a)
        rooms.append(int(b))
        count.append(0)

    def go(i, r):
        if rooms[i] != r:
            rooms[i] = r
            count[i] += 1

    for k in range(q):
        p = lines[1 + n + k].split()
        i = int(p[1]) - 1
        if p[0] == "M":
            go(i, int(p[2]))
        elif p[0] == "S":
            j = int(p[2]) - 1
            x, y = rooms[i], rooms[j]
            go(i, y)
            go(j, x)
        else:
            print(names[i], rooms[i], count[i])
    for i in range(n):
        print(names[i], rooms[i], count[i])

main()
