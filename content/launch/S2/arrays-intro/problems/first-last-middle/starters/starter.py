import sys


def first_mark(a):
    # Return the first mark of the list.
    # TODO: your code here
    return 0


def last_mark(a):
    # Return the last mark of the list.
    # TODO: your code here
    return 0


def middle_mark(a):
    # Return the middle mark: the one in box (n - 1) // 2.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(f"{first_mark(a)} {last_mark(a)} {middle_mark(a)}")
    sys.stdout.write("\n".join(out) + "\n")


main()
