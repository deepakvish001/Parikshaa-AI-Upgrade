import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    s = [int(x) for x in data[3:3 + n]]
    # TODO: prepare what you need from the switches here
    out = []
    for t in data[3 + n:3 + n + q]:
        t = int(t)
        out.append(0)   # TODO: the fewest switches that give pattern t, or -1
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
