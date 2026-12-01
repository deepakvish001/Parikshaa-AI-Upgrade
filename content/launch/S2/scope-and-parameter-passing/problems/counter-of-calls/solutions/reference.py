import sys

rings = 0  # global: every function in the file can see it


def new_day():
    global rings  # without this line, Python would make a new local rings
    rings = 0  # viz: reset


def ring(speed, limit):
    global rings
    if speed > limit:
        rings += 1  # viz: ring


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, limit = int(data[pos]), int(data[pos + 1])
        pos += 2
        new_day()
        for i in range(n):
            ring(int(data[pos + i]), limit)
        pos += n
        out.append(str(rings))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
