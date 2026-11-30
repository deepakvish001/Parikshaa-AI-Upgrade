import sys


def forward_distance(a, b):
    # Return how many stops forward the bus goes from stop a to stop b (0 to 25), going round after z.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append(str(forward_distance(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
