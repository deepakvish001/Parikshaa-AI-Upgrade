import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    ways = [[] for _ in range(n + 1)]
    for i in range(m):
        ways[data[2 + 2 * i]].append(data[3 + 2 * i])
    result = {}
    changed = True
    while changed:
        changed = False
        for red in range(1, n + 1):
            for blue in range(1, n + 1):
                if (red, blue) in result:
                    continue
                after = [result.get((x, blue)) for x in ways[red]] + [result.get((red, x)) for x in ways[blue]]
                if "lost" in after:
                    result[red, blue] = "won"
                    changed = True
                elif all(x == "won" for x in after):
                    result[red, blue] = "lost"
                    changed = True
    marks = list(result.values())
    print(marks.count("won"), marks.count("lost"), n * n - len(marks))


main()
