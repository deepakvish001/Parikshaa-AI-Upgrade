import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    g = data[1:]
    bad = [(i, j) for i in range(n) for j in range(n) if i < j and g[i][j] != g[j][i]]
    if not bad:
        print(0, 0)
        return
    counts = [sum(1 for p in bad if r in p) for r in range(n)]
    print(len(bad), counts.index(max(counts)) + 1)


main()
