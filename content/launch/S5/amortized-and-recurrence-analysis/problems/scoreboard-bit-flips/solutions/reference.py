import sys


def flips_from_zero(n):
    # Bulb i (worth 2^i) flips once every 2^i steps, so counting from 0 to n it flips n // 2^i times.
    total = 0
    step = 1
    while step <= n:
        total += n // step  # viz: bit
        step *= 2
    return total  # viz: total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        a, b = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        # The flips from a to b are the flips from 0 to b minus the flips from 0 to a.
        out.append(str(flips_from_zero(b) - flips_from_zero(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
