import sys


def square(x):
    # Tiles on a square plot with side x. Python integers never overflow.
    return x * x


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        sa = square(a)  # viz: first
        sb = square(b)  # viz: second
        total = sa + sb
        out.append(str(total))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
