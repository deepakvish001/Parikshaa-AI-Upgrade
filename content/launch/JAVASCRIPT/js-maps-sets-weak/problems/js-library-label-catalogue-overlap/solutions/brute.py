import sys

def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    pairs = []
    for line in lines[2:2 + q]:
        w = line.split()
        if w[0] == "T" or w[0] == "U":
            p = (int(w[1]), w[2])
            had = p in pairs
            if w[0] == "T":
                if not had:
                    pairs.append(p)
                print("no" if had else "yes")
            else:
                if had:
                    pairs.remove(p)
                print("yes" if had else "no")
        elif w[0] == "W":
            i = int(w[1])
            left = [p for p in pairs if p[0] != i]
            print(len(pairs) - len(left))
            pairs = left
        elif w[0] == "C":
            a = [c for c, l in pairs if l == w[1]]
            b = [c for c, l in pairs if l == w[2]]
            both = len([c for c in a if c in b])
            print(both, len(a) - both, len(a) + len([c for c in b if c not in a]))
        else:
            x = [l for c, l in pairs if c == int(w[1])]
            y = [l for c, l in pairs if c == int(w[2])]
            print(len([l for l in x if l in y]))

main()
