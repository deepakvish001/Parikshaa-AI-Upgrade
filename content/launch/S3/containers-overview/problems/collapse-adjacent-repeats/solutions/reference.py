import sys

runs = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    for i in range(n):
        v = int(data[1 + i])
        # Each run is [value, count]. Only the last run can grow, so we look at runs[-1] only.
        if runs and runs[-1][0] == v:
            runs[-1][1] += 1   # viz: grow
        else:
            runs.append([v, 1])   # viz: new
    values = " ".join(str(r[0]) for r in runs)
    counts = " ".join(str(r[1]) for r in runs)
    sys.stdout.write(values + "\n" + counts + "\n")


main()
