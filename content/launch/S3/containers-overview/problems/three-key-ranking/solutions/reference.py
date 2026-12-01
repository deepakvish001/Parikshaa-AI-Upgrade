import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rows = []
    for i in range(n):
        solved = int(data[1 + 3 * i])
        penalty = int(data[2 + 3 * i])
        name = data[3 + 3 * i].decode()
        # A tuple compares field by field. -solved puts more solved first; then penalty, then name.
        rows.append((-solved, penalty, name))   # viz: read
    rows.sort()   # viz: sort
    for neg, penalty, name in rows:
        out.append(name)   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
