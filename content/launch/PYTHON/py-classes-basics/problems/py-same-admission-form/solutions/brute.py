import sys

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    keys = []
    for s in lines[1:n + 1]:
        name, c, phone = s.split()
        keys.append([name.lower(), int(c)])

    def same(i):
        total = 0
        for k in keys:
            if k == keys[i]:
                total += 1
        return total

    for t in range(q):
        p = lines[n + 1 + t].split()
        i = int(p[1]) - 1
        if p[0] == "E":
            r = keys[i] == keys[int(p[2]) - 1]
            print(r, not r)
        elif p[0] == "C":
            print(same(i))
        elif p[0] == "F":
            for j in range(n):
                if keys[j] == keys[i]:
                    print(j + 1)
                    break
        elif p[0] == "P":
            keys[i][1] += 1
        else:
            print(False)
    print(same(0))

main()
