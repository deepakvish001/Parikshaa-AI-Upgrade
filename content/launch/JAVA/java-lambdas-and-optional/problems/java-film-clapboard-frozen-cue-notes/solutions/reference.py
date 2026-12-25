import sys


def main():
    d = sys.stdin.read().split("\n")
    n, q = map(int, d[0].split())
    takes = [0] + list(map(int, d[1].split()))
    cues = []
    out = []
    for i in range(q):
        p = list(map(int, d[2 + i].split()))
        if p[0] == 1:
            cues.append([p[1], takes[p[1]], 0])
        elif p[0] == 4:
            for s in range(p[1], p[2] + 1):
                cues.append([s, takes[s], 0])
        elif p[0] == 2:
            takes[p[1]] += 1
        else:
            c = cues[p[1] - 1]
            c[2] += 1
            out.append(f"{c[0]} {c[1]} {takes[c[0]]} {c[2]}")
    print("\n".join(out))


main()
