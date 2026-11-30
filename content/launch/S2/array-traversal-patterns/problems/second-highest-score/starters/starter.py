import sys


def second_highest(a):
    # Return the second highest DISTINCT score in a, or None if every score is equal.
    # Use one walk with two variables.
    # TODO: your code here
    return None


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        answer = second_highest(a)
        out.append("NONE" if answer is None else str(answer))
    sys.stdout.write("\n".join(out) + "\n")


main()
