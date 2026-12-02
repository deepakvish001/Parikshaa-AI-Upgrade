import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for tc in range(1, t + 1):
        n = int(data[tc])
        if n == 1:
            # 1 entry that is not 0 can never add up to 0.
            out.append("-1")  # viz: impossible
            continue
        vals = []
        k = 1
        if n % 2 == 1:
            # Odd n: 3 entries that cancel, then the rest in +k, -k pairs above 3.
            vals += [1, 2, -3]  # viz: triple
            k = 4
        while len(vals) < n:
            vals.append(k)
            vals.append(-k)  # viz: pair
            k += 1
        out.append(" ".join(map(str, vals)))
    sys.stdout.write("\n".join(out) + "\n")


main()
