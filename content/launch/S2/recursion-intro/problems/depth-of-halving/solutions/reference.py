import sys

sys.setrecursionlimit(20000)

deepest = 0  # the frame number of the deepest call, set by the base case


def steps(n, level):
    # level is the number of this frame on the stack: the first call is frame 1.
    global deepest
    # Base case: n is 1, no steps left. This is always the deepest frame of the chain.
    if n == 1:
        deepest = level
        return 0  # viz: base
    # Leap of faith: the call on the next number returns its own steps. This step adds 1.
    if n % 2 == 0:
        rest = steps(n // 2, level + 1)  # viz: half
    else:
        rest = steps(n - 1, level + 1)  # viz: minus
    return 1 + rest


def main():
    global deepest
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + q])
        deepest = 0
        f = steps(n, 1)
        out.append(f"{f} {deepest}")
    sys.stdout.write("\n".join(out) + "\n")


main()
