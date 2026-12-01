import sys


def solve(trays, k):
    # TODO: return the tray sizes after k nights, from biggest to smallest
    return []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        trays = [int(v) for v in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        out.append(" ".join(map(str, solve(trays, k))))
    sys.stdout.write("\n".join(out) + "\n")


main()
