import sys

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    names = lines[1:n + 1]
    plates = [0] * n
    special = {}
    common = 30

    def bill(i):
        return plates[i] * (special[i] if i in special else common)

    for k in range(q):
        p = lines[n + 1 + k].split()
        if p[0] == "R":
            common = int(p[1])
            continue
        i = int(p[1]) - 1
        if p[0] == "E":
            plates[i] += 1
        elif p[0] == "O":
            special[i] = int(p[2])
        elif p[0] == "D":
            if i in special:
                del special[i]
        else:
            print(bill(i))
    for i in range(n):
        print(names[i], plates[i], bill(i))

main()
