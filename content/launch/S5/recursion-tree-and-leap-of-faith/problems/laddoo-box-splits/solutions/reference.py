import sys


def count_boxes(n):
    # Base case: a box of 1 laddoo is not split. It is the only box.
    if n == 1:
        total = 1  # viz: base
        return total
    # Leap of faith: count_boxes(a) = 2a - 1 and count_boxes(b) = 2b - 1 for the two halves.
    # 1 + (2a - 1) + (2b - 1) = 2(a + b) - 1 = 2n - 1, so no call is needed at all.
    total = 2 * n - 1  # viz: formula
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(count_boxes(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
