import sys


def run(steps, v):
    for kind, x in steps:
        if kind == "add":
            v += x
        elif kind == "off":
            v = v - x if v > x else 0
        elif kind == "half":
            v //= 2
        elif v > x:
            v = x
    return v


def main():
    d = sys.stdin.read().split()
    i = 1
    steps = []
    for _ in range(int(d[0])):
        cmd = d[i]
        i += 1
        if cmd == "push":
            steps.append((d[i], int(d[i + 1])))
            i += 2
        elif cmd == "pop":
            if steps:
                steps.pop()
        else:
            v = int(d[i])
            i += 1
            print(run(steps, v), run(steps[::-1], v))
    print("steps", len(steps))


main()
