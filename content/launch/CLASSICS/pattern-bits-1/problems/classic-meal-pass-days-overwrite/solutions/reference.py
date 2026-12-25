import sys


def put_days(old, new, i, j):
    # Return the old pass with bits i..j replaced by the plan new.
    mask = ((1 << (j - i + 1)) - 1) << i  # viz: mask
    kept = old & ~mask  # viz: clear
    moved = new << i
    return kept | moved  # viz: write


def main():
    data = sys.stdin.read().split()
    out = []
    for k in range(int(data[0])):
        old, new, i, j = (int(v) for v in data[1 + 4 * k:5 + 4 * k])
        out.append(put_days(old, new, i, j))
    print(*out, sep="\n")


main()
