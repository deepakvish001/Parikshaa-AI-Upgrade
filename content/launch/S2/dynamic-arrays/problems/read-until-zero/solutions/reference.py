import sys


def read_until_zero(data):
    # Collect the numbers before the 0 marker. We do not know how many there are.
    v = []
    pos = 0
    while True:
        x = int(data[pos])
        pos += 1
        if x == 0:
            break
        v.append(x)
    return v


def reversed_list(v):
    # A new list with the values of v, from the last to the first.
    r = []
    for i in range(len(v) - 1, -1, -1):
        r.append(v[i])  # viz: back
    return r


def main():
    data = sys.stdin.buffer.read().split()
    v = read_until_zero(data)
    r = reversed_list(v)
    sys.stdout.write(str(len(v)) + "\n" + " ".join(map(str, r)) + "\n")


main()
