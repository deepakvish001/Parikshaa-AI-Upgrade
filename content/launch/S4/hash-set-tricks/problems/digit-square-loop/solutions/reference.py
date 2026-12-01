import sys


def main():
    data = sys.stdin.buffer.read().split()
    w, q = int(data[0]), int(data[1])
    half = 10 ** (w // 2)   # dropping the last w / 2 digits of the square is // half
    size = 10 ** w          # keeping the last w of the rest is % size
    out = []
    for k in range(q):
        x = int(data[2 + k])
        first = {}          # number -> the step at which the machine first showed it
        step = 0
        while x not in first:
            first[x] = step   # viz: show
            x = x * x // half % size
            step += 1
        loop = step - first[x]
        out.append(str(step) + " " + str(loop))   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
