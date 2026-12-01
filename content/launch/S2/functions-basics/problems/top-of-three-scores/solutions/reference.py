import sys


def max_of_two(x, y):
    # The bigger of two numbers. On a tie both are the same, so either is right.
    if x > y:
        return x
    return y


def max_of_three(a, b, c):
    best = max_of_two(a, b)  # viz: first
    best = max_of_two(best, c)  # viz: second
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b, c = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        answer = max_of_three(a, b, c)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
