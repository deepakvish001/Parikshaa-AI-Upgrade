import sys

out = []


def main():
    # split() with no argument cuts at any run of spaces and line breaks and drops empty pieces,
    # so blank lines and extra spaces simply disappear. Token 0 is n; tokens 1..n are the numbers.
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    total = 0
    best = int(data[1])
    best_pos = 1
    for i in range(1, n + 1):
        x = int(data[i])
        total += x                                                             # viz: add
        if x > best:
            best = x
            best_pos = i                                                       # viz: best
    out.append(str(total))
    out.append(f"{best} {best_pos}")
    sys.stdout.write("\n".join(out) + "\n")


main()
