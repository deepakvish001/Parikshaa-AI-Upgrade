import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    t = []
    for i in range(n):
        c, p = lines[1 + i].split()
        t.append([c, int(p)])

    def text(x):
        return "%s Rs %d.%02d" % (x[0], x[1] // 100, x[1] % 100)

    for row in lines[1 + n:1 + n + q]:
        w = row.split()
        op = w[0]
        if op == "top":
            print(max(x[1] for x in t))
            continue
        a = t[int(w[1]) - 1]
        if op in ("show", "raw"):
            print(text(a))
        elif op == "num":
            print(a[1])
        elif op == "tag":
            print("bus " + a[0])
        elif op == "add":
            a[1] += int(w[2])
        else:
            b = t[int(w[2]) - 1]
            if op == "plate":
                print(a[0] + b[0])
            elif op == "diff":
                print(a[1] - b[1])
            elif op == "less":
                print("yes" if a[1] < b[1] else "no")
            else:
                print(text(a) + " / " + text(b))


main()
