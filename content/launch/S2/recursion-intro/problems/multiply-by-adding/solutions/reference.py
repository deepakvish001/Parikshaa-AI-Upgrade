import sys

sys.setrecursionlimit(20000)


def multiply(a, b):
    # Base case: 0 thalis bring 0 rupees.
    if b == 0:
        return 0  # viz: base
    # Leap of faith: multiply(a, b - 1) is the money for b - 1 thalis. One more thali adds a.
    rest = multiply(a, b - 1)
    total = a + rest  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        a, b = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        out.append(str(multiply(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
