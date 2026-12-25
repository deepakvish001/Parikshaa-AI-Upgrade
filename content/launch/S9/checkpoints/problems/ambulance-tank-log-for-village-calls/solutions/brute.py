import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, f = data[0], data[1]
    history = [("start", f)]
    for far in data[2:2 + n]:
        left = history[-1][1]
        need = far + far
        if need > f:
            history.append(("pass", left))
        elif need > left:
            history.append(("fill", f - need))
        else:
            history.append(("go", left - need))
    kinds = [kind for kind, _ in history]
    print(kinds.count("fill"), kinds.count("pass"), history[-1][1])


main()
