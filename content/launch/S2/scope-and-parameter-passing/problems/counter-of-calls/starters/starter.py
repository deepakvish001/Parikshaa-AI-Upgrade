import sys

rings = 0  # global counter: every function in the file can see it


def new_day():
    # A new day starts: set rings back to 0.
    # Tip: a function that assigns to a global needs the line  global rings  first.
    # TODO: your code here
    pass


def ring(speed, limit):
    # Called once for every vehicle. Add 1 to rings when speed is above limit.
    # TODO: your code here
    pass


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
        out.append(str(rings))
    sys.stdout.write("\n".join(out) + "\n")


main()
