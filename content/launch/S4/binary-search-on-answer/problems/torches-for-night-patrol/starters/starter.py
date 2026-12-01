import sys


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + m]]
    out = []
    for j in range(q):
        g = int(data[2 + m + j])
        # TODO: the largest whole number of hours T that g torches can burn together
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
