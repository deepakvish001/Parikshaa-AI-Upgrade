import sys

out = []


def digit_sum(v):
    s = 0
    while v > 0:
        s += v % 10
        v //= 10
    return s


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    for j in range(1, q + 1):
        x = int(data[j])
        # The final digit keeps the remainder of x mod 9 (a 9 for a multiple of 9, a 0 only for 0).
        last = 0 if x == 0 else 1 + (x - 1) % 9
        # The steps: at most 3 for x <= 10^18, so a plain simulation is fast.
        y = x
        steps = 0
        while y >= 10:
            y = digit_sum(y)
            steps += 1                                                         # viz: step
        out.append(f"{steps} {last}")                                          # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
