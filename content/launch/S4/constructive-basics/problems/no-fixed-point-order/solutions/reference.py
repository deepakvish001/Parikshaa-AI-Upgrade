import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    p = []
    for c in range(1, t + 1):
        n = int(data[c])  # viz: case
        if n == 1:
            # The only copy is the student's own copy, so no plan exists.
            out.append("-1")  # viz: none
            continue
        # Shift by one: student i checks copy i + 1, and student n checks copy 1.
        p = [0] * n
        for i in range(1, n + 1):
            p[i - 1] = i % n + 1  # viz: place
        out.append(" ".join(map(str, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
