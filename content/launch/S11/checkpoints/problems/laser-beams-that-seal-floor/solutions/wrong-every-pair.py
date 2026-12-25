import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    beams = [data[1 + 4 * i: 5 + 4 * i] for i in range(n)]
    flat = [(i, b) for i, b in enumerate(beams) if b[1] == b[3]]
    tall = [(i, b) for i, b in enumerate(beams) if b[1] != b[3]]
    root = list(range(n))

    def find(a):
        while root[a] != a:
            root[a] = root[root[a]]
            a = root[a]
        return a

    answer = 0
    for i, (a, y, b, _) in flat:
        for j, (x, c, _, d) in tall:
            if a <= x <= b and c <= y <= d:
                p, q = find(i), find(j)
                if p == q:
                    answer += 1
                else:
                    root[p] = q
    print(answer)


main()
