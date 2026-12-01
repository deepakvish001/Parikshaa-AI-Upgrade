import sys

out = []


def main():
    # Read everything once and cut it into lines: line 1 is n, line 2 the points, line 3 the name.
    lines = sys.stdin.buffer.read().decode().split("\n")
    n = int(lines[0])
    points = lines[1].split()
    total, best = 0, 0
    for i in range(n):
        p = int(points[i])
        total += p
        best = max(best, p)                                                    # viz: point
    # The name is the whole 3rd line, spaces and all. Never split it.
    name = lines[2].rstrip("\r")                                               # viz: name
    out.append(name)
    out.append(f"{total} {best}")                                              # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
