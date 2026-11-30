import sys

sys.setrecursionlimit(20000)


def steps_to_one(n):
    # Base case: n is already 1, so no more steps are needed.
    if n == 1:
        return 0  # viz: base
    # One step of the rule. Python integers never overflow, so 3n + 1 is always exact.
    if n % 2 == 0:
        nxt = n // 2
    else:
        nxt = 3 * n + 1
    # Leap of faith: steps_to_one(nxt) counts the steps from nxt. This step adds 1.
    rest = steps_to_one(nxt)
    total = 1 + rest  # viz: step
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(steps_to_one(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
