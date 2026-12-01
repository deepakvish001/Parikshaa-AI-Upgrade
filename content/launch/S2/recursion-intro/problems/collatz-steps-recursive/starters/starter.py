import sys

sys.setrecursionlimit(20000)


def steps_to_one(n):
    # Return how many steps the rule (even: n / 2, odd: 3n + 1) takes to reach 1, using recursion.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(steps_to_one(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
