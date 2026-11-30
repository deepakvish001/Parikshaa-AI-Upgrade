import sys

sys.setrecursionlimit(20000)

deepest = 0  # set this to the frame number of the deepest call (the first call is frame 1)


def steps(n, level):
    # Return f(n): f(1) = 0, f(n) = 1 + f(n / 2) for even n, 1 + f(n - 1) for odd n > 1.
    # level is the number of this frame; call the next one with level + 1.
    # TODO: your code here
    return 0


def main():
    global deepest
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + q])
        deepest = 0
        f = steps(n, 1)
        out.append(f"{f} {deepest}")
    sys.stdout.write("\n".join(out) + "\n")


main()
