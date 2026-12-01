import sys


def solve(c):
    # TODO: c[0..25] are the counts of the letters a..z. Return a palindrome that uses
    # exactly these letters, or "-1" if there is none.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        c = [int(x) for x in data[1 + 26 * k:27 + 26 * k]]
        out.append(solve(c))
    sys.stdout.write("\n".join(out) + "\n")


main()
