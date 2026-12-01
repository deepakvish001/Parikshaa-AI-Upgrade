import sys

sys.setrecursionlimit(20000)


def ring(k, line):
    # Base case: bell 1 is where the priest turns, so it rings only once.
    if k == 1:
        line.append(1)  # viz: turn
        return
    line.append(k)  # viz: down
    # Leap of faith: ring(k - 1, line) does the whole walk below bell k.
    ring(k - 1, line)
    line.append(k)  # viz: up


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        n = int(data[i])
        line = []  # a fresh line for every test
        ring(n, line)
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
