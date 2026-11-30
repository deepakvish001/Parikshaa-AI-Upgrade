import sys


def power(base, exp):
    # Start from 1 and multiply by base exactly exp times.
    # For exp = 0 the loop never runs, so power(b, 0) = 1.
    result = 1
    for _ in range(exp):
        result *= base  # viz: multiply
    return result


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        s, h = int(data[pos]), int(data[pos + 1])
        pos += 2
        cells = s * power(2, h)
        out.append(str(cells))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
