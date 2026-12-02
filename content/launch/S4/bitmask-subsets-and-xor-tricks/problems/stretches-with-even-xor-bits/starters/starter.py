import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # TODO: prepare what you need from the codes here
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        even, odd = 0, 0   # TODO: count the stretches inside l..r
        out.append(f"{even} {odd}")
    sys.stdout.write("\n".join(out) + "\n")


main()
