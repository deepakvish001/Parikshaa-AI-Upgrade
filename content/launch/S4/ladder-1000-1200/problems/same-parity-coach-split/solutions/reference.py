import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        n = int(data[1 + 2 * c])
        k = int(data[2 + 2 * c])
        # All odd: give 1 student to each of the first k - 1 coaches; the last coach gets the rest.
        left_odd = n - (k - 1)  # viz: odd
        if left_odd >= 1 and left_odd % 2 == 1:
            out.append("YES")
            out.append(" ".join(["1"] * (k - 1) + [str(left_odd)]))
            continue
        # All even: give 2 students to each of the first k - 1 coaches; the last coach gets the rest.
        left_even = n - 2 * (k - 1)  # viz: even
        if left_even >= 2 and left_even % 2 == 0:
            out.append("YES")
            out.append(" ".join(["2"] * (k - 1) + [str(left_even)]))
        else:
            out.append("NO")  # viz: no
    sys.stdout.write("\n".join(out) + "\n")


main()
