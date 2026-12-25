import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    code = data[2:]
    groups = {}
    for start in range(n - m + 1):
        names = {}
        row = []
        for token in code[start:start + m]:
            if token < 0:
                row.append(token)
            else:
                if token not in names:
                    names[token] = len(names) + 1
                row.append(names[token])
        key = tuple(row)
        if key not in groups:
            groups[key] = [0, start + 1]
        groups[key][0] += 1
    size = max(g[0] for g in groups.values())
    print(size, min(g[1] for g in groups.values() if g[0] == size))


main()
