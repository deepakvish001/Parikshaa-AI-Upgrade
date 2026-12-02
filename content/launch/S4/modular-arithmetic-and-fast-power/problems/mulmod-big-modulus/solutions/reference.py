import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        a = int(data[1 + 3 * i])
        b = int(data[2 + 3 * i])
        m = int(data[3 + 3 * i])
        # a * b mod m by doubling: walk the bits of b, adding a, 2a, 4a, ... (all mod m).
        # Every value stays below m <= 10^18, and a sum of 2 of them is below 2 * 10^18.
        result = 0
        x = a  # x holds a * 2^j mod m for the j-th bit of b
        y = b
        while y > 0:
            if y % 2 == 1:
                result = (result + x) % m  # viz: add
            x = (x + x) % m  # viz: double
            y //= 2
        out.append(str(result))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
