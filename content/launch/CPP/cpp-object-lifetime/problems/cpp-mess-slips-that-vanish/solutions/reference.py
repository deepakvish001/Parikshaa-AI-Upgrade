import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        k, n = int(data[1 + 2 * i]), data[2 + 2 * i]
        w, r, t = "write " + n, "read " + n, "tear " + n
        out += {1: [w, t, "bell"], 2: [w, r, t, "bell"], 3: [w, r, "bell", t], 4: ["bell", w, r, t]}[k]
    print("\n".join(out))


main()
