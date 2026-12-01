import sys


# Wrong: the "return -1" sits in an else inside the loop, so it gives up after checking only the last box.
def last_position(a, x):
    for i in range(len(a) - 1, -1, -1):
        if a[i] == x:
            return i + 1
        else:
            return -1
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        out.append(str(last_position(a, int(data[2 + n + k]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
