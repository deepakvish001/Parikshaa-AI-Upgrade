import sys


def main():
    rows = sys.stdin.read().split("\n")
    n, q = map(int, rows[0].split())
    reel = [int(x) for x in rows[1].split()]
    where = list(range(n))
    for k in range(q):
        cmd = [int(x) for x in rows[2 + k].split()]
        if cmd[0] == 1:
            begin = cmd[1] - 1
            where = where[begin:begin + cmd[2]]
        elif cmd[0] == 2:
            reel[cmd[1] - 1] = cmd[2]
        else:
            where = list(range(n))
        if where:
            shown = [reel[i] for i in where]
            print(len(shown), shown[0], shown[-1], sum(shown))
        else:
            print(0)


main()
