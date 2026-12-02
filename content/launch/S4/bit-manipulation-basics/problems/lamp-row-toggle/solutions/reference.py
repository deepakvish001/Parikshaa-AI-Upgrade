import sys


def main():
    data = sys.stdin.buffer.read().split()
    x, q = int(data[0]), int(data[1])
    out = []
    for t in range(q):
        op = data[2 + 2 * t]
        i = int(data[3 + 2 * t])
        mask = 1 << i  # only bit i is 1
        if op == b"set":
            x = x | mask  # viz: set
        elif op == b"clear":
            x = x & ~mask  # viz: clear
        else:
            x = x ^ mask  # viz: flip
        out.append(str(x))
    sys.stdout.write("\n".join(out) + "\n")


main()
