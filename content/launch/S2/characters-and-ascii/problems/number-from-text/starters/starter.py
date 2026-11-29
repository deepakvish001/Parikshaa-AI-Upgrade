import sys


def to_number(s):
    # Return the number written in s (up to 18 digits, maybe with leading zeros).
    # Build it yourself with ord(c) - ord("0"); do not call int(s).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = to_number(data[k].decode())
        out.append(f"{n} {n + 1}")
    sys.stdout.write("\n".join(out) + "\n")


main()
