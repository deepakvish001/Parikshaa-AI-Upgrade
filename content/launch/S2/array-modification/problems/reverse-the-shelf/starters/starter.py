import sys


def reverse_shelf(a):
    # Reverse the list a in place: the last box comes first, the first box goes last.
    # Change a itself: main prints a after the call. Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        reverse_shelf(a)
        out.append(" ".join(map(str, a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
