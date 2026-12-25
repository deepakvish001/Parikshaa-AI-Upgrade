import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    club = list(range(n + 1))
    feuds = []
    out = []
    for i in range(q):
        t, a, b = map(int, data[2 + 3 * i:5 + 3 * i])
        x, y = club[a], club[b]
        if t == 1:
            if x == y:
                out.append("N")
            else:
                feuds.append((a, b))
                out.append("Y")
        elif x == y:
            out.append("Y")
        elif any({club[u], club[w]} == {x, y} for u, w in feuds):
            out.append("N")
        else:
            for v in range(n + 1):
                if club[v] == y:
                    club[v] = x
            out.append("Y")
    print("".join(out))


main()
