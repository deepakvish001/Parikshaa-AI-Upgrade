import sys


def solve(p):
    # TODO: p is the list of times. Return 2 strings: the smallest total of finish times,
    # and the order of the tasks (1-based indices, separated by spaces).
    return "0", ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        p = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.extend(solve(p))
    sys.stdout.write("\n".join(out) + "\n")


main()
