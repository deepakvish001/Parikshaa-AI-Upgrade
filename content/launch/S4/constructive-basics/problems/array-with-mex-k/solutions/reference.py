import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for tc in range(t):
        n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
        if k > n:
            # MEX = k needs all of 0, 1, ..., k - 1 on the board: k different numbers, but only n players.
            out.append("-1")  # viz: impossible
            continue
        arr = list(range(k))  # viz: must
        # The other n - k players wear k + 1: it is not k, so k stays missing, and it fills no gap below k.
        arr += [k + 1] * (n - k)  # viz: fill
        out.append(" ".join(map(str, arr)))
    sys.stdout.write("\n".join(out) + "\n")


main()
