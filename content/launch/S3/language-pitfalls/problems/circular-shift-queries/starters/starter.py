import sys


def solve(n, values, commands):
    # TODO: return 1 line for every command (3, p). A command is (1, k), (2, p, v) or (3, p).
    # Moving every number on each scroll is too slow; Python's % is never negative.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:2 + n]]
    commands = []
    pos = 2 + n
    for _ in range(q):
        t = int(data[pos])
        size = 3 if t == 2 else 2
        commands.append(tuple(int(x) for x in data[pos:pos + size]))
        pos += size
    sys.stdout.write("\n".join(solve(n, values, commands)) + "\n")


main()
