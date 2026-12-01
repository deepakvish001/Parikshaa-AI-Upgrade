import sys

sys.setrecursionlimit(20000)


def brackets(d):
    # Return d opening brackets followed by d closing brackets, built with recursion:
    # one pair "(" + ... + ")" around the answer for d - 1.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(brackets(int(data[1 + q])))
    sys.stdout.write("\n".join(out) + "\n")


main()
