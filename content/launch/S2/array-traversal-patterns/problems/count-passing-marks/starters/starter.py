import sys


def count_passing(a, p):
    # Return how many marks in a are at least p (a mark equal to p passes).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, p = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(count_passing(a, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
