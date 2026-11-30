import sys


def repeat_pattern(w, k):
    # Return k copies of w with one "-" between two copies, and no "-" at the start or the end.
    # Example: repeat_pattern("chai", 3) gives "chai-chai-chai".
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        w = data[1 + 2 * q].decode()
        k = int(data[2 + 2 * q])
        out.append(repeat_pattern(w, k))
    sys.stdout.write("\n".join(out) + "\n")


main()
