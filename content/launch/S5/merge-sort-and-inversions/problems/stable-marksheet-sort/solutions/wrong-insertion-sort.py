import sys

# Correct but slow: insertion sort is stable (it never moves a student past an equal one),
# but it shifts students one place at a time. With n = 5 * 10^4 students in random order
# that is about n^2 / 4 = 6 * 10^8 shifts: far too slow.


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = [data[1 + 2 * q] for q in range(n)]
    marks = [int(data[2 + 2 * q]) for q in range(n)]
    order = list(range(n))
    for p in range(1, n):
        s = order[p]
        q = p - 1
        while q >= 0 and marks[order[q]] < marks[s]:
            order[q + 1] = order[q]
            q -= 1
        order[q + 1] = s
    out = [names[s] for s in order]
    out.append(str(sum(1 for p in range(n) if order[p] != p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
