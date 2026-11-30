import sys


def rotate_huge(a, k, d):
    # Turn the list a by k steps, to the left if d == "L" and to the right if d == "R".
    # k can be as big as 10^18. Change a itself: main prints a after the call. Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, d = int(data[pos]), int(data[pos + 1]), data[pos + 2].decode()
        a = [int(v) for v in data[pos + 3:pos + 3 + n]]
        pos += 3 + n
        rotate_huge(a, k, d)
        out.append(" ".join(map(str, a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
