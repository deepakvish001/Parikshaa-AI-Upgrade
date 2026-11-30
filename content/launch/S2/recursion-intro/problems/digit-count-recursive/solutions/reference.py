import sys

sys.setrecursionlimit(20000)


def digit_count(n):
    # Base case: a number below 10 (0 included) has exactly one digit.
    if n < 10:
        return 1  # viz: base
    # Leap of faith: digit_count(n // 10) counts all digits but the last one.
    rest = digit_count(n // 10)  # viz: back
    return rest + 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = digit_count(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
