import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    light = [0] * n
    i = 2
    for _ in range(q):
        op = data[i]
        i += 1
        if op in ("on", "off"):
            light[int(data[i]) - 1] = 1 if op == "on" else 0
            i += 1
        elif op == "flip":
            light = [1 - x for x in light]
        elif op == "all":
            print(int(sum(light) == n))
        elif op == "any":
            print(int(sum(light) > 0))
        else:
            print(sum(light))


main()
