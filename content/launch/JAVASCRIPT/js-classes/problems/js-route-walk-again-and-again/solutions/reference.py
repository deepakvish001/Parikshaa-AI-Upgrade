import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    r = []
    for row in lines[1:q + 1]:
        w = row.split()
        op = w[0]
        if op == "add":
            r = r + [w[1]]
        elif op == "move":
            if r:
                s = int(w[1]) % len(r)
                r = r[s:] + r[:s]
        elif op == "drop":
            r = r[1:]
        elif op == "list":
            print(" ".join(r) if r else "-")
        elif op == "head":
            two = (r + ["-", "-"])[:2]
            print(two[0], two[1])
        elif op == "pairs":
            print(sum(1 for a in r for b in r if len(a) < len(b)))
        else:
            k = int(w[1])
            row = [a + ">" + b for a, b in zip(r, r[k:])]
            print(" ".join(row) if row else "-")


main()
