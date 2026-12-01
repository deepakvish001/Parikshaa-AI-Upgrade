import sys


def main():
    data = sys.stdin.buffer.read().split()
    w, q = int(data[0]), int(data[1])
    out = []
    for k in range(q):
        x = int(data[2 + k])
        # TODO: run the machine from x until it shows a number for the second time;
        # print the number of steps and the length of the loop
        out.append("0 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
