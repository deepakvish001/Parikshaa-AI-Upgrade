import sys


def evaluate(s):
    # TODO: return the value of the bill line s (numbers, + - *, spaces; * before + and -).
    return 0


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(1, t + 1):
        out.append(str(evaluate(lines[k].rstrip("\r"))))
    sys.stdout.write("\n".join(out) + "\n")


main()
