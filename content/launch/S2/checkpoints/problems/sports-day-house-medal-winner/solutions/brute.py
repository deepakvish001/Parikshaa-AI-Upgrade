import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = [(data[1 + 4 * i], [int(x) for x in data[2 + 4 * i:5 + 4 * i]]) for i in range(n)]
    for i, (name, mine) in enumerate(rows):
        if all(other <= mine for _, other in rows) and all(other != mine for _, other in rows[:i]):
            print(name)
            return


main()
