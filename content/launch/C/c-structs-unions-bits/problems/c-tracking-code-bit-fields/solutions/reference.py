import sys

WIDTHS = [3, 1, 1, 20, 7]


def pack(fields):
    bits = "".join(format(x, "0%db" % w) for x, w in zip(reversed(fields), reversed(WIDTHS)))
    return int(bits, 2)


def main():
    lines = sys.stdin.read().split("\n")
    head = list(map(int, lines[0].split()))
    q, fields = head[0], head[1:]
    print(pack(fields))
    where = {"T": 0, "E": 1, "I": 2, "G": 3, "Z": 4}
    for line in lines[1:q + 1]:
        op, v = line.split()
        v = int(v)
        i = where[op]
        if op == "E":
            v = fields[i] ^ 1
        elif op == "G":
            v += fields[i]
        fields[i] = v & ((1 << WIDTHS[i]) - 1)
        print(pack(fields), *fields)


main()
