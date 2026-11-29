import sys

out = []


def count_runs(c, n):
    # n is at most 10^9, so shape C needs at most 30 steps of the loop below.
    if c == "A":
        runs = n                       # viz: shape-a
    elif c == "B":
        runs = n * n                   # viz: shape-b
    elif c == "C":
        runs = 0
        i = 1
        while i <= n:
            runs += 1                  # viz: double
            i *= 2
    else:
        runs = n * (n + 1) // 2        # viz: shape-d
    return runs


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for q in range(t):
        c = data[1 + 2 * q].decode()
        n = int(data[2 + 2 * q])
        out.append(count_runs(c, n))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
