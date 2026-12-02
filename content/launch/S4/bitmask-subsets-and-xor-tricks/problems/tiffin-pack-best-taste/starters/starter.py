import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    w = [int(data[2 + 2 * i]) for i in range(n)]   # weight of dish i (bit i)
    t = [int(data[3 + 2 * i]) for i in range(n)]   # taste of dish i
    # TODO: prepare what you need from all 2^n packs here
    out = []
    pos = 2 + 2 * n
    for _ in range(q):
        cap = int(data[pos])
        pos += 1
        # TODO: the best taste of a pack with weight <= cap
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
