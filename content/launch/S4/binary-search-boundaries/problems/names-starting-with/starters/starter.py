import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = data[2:2 + n]   # the diary names in dictionary order
    out = []
    for k in range(q):
        p = data[2 + n + k]
        # TODO: how many names start with p
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
