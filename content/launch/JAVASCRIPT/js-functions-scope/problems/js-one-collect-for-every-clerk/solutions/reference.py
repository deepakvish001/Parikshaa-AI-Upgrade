import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    clerks = []
    for line in lines[1:n + 1]:
        name, total = line.split()
        clerks.append([name, int(total)])
    reports = []
    out = []
    for line in lines[n + 1:n + q + 1]:
        p = line.split()
        if p[0] == "collect":
            clerk = clerks[int(p[1]) - 1]
            clerk[1] += sum(int(x) for x in p[3:])
            reports.append(clerk)
            out.append(str(clerk[1]))
        else:
            clerk = reports[int(p[1]) - 1]
            out.append(f"{clerk[0]} {clerk[1]}")
    print("\n".join(out))


main()
