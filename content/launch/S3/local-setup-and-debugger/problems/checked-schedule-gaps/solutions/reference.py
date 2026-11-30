import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    times = sorted(int(x) for x in data[1:1 + n])
    best, a, b = 0, 0, 0  # every gap is at least 1, so 0 is below all of them
    for i in range(1, n):
        # The input promises distinct times; assert checks the promise (python3 runs asserts
        # unless started with -O).
        assert times[i] != times[i - 1], f"2 pings at the same second: {times[i]}"
        g = times[i] - times[i - 1]                                            # viz: check
        if g > best:  # > keeps the FIRST pair with the largest gap
            best, a, b = g, times[i - 1], times[i]                             # viz: take
    out.append(f"{best} {a} {b}")                                              # viz: done
    sys.stdout.write("\n".join(out) + "\n")


main()
