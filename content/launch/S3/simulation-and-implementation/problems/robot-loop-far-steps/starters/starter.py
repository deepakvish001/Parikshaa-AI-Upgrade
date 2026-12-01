import sys


def solve(m, s, ks, tx, ty, out):
    # TODO: for every k append "x y" (the cell after k steps), then the first time on (tx, ty) or -1
    pass


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    s = data[2].decode()
    ks = [int(v) for v in data[3:3 + q]]
    tx, ty = int(data[3 + q]), int(data[4 + q])
    out = []
    solve(m, s, ks, tx, ty, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
