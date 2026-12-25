import sys


def main():
    data = sys.stdin.read().split()
    pos = [int(x) for x in data[1::2]]
    speed = [int(x) for x in data[2::2]]
    out = []
    for i in range(len(pos)):
        if i + 1 < len(pos) and speed[i] > speed[i + 1]:
            out.append("%.6f" % ((pos[i + 1] - pos[i]) / (speed[i] - speed[i + 1])))
        else:
            out.append("-1")
    print(" ".join(out))


main()
