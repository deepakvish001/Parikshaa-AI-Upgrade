import sys


def main():
    lines = sys.stdin.read().split("\n")
    t, q = map(int, lines[0].split())
    first = tuple(tuple(lines[1 + i].split()[1:]) for i in range(t))
    versions = [first]
    out = []
    for i in range(q):
        p = lines[1 + t + i].split()
        v, c = int(p[1]), int(p[2]) - 1
        if p[0] == "add":
            old = versions[v]
            new = old[:c] + (old[c] + (p[3],),) + old[c + 1:]
            versions.append(new)
            members = new[c]
        else:
            members = versions[v][c]
        out.append(" ".join(members) if members else "-")
    print("\n".join(out))


main()
