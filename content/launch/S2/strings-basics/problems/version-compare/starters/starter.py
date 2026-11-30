import sys


def compare_versions(a, b):
    # Return 1 if version a is newer, -1 if version b is newer, 0 if they are the same.
    # Compare part by part as numbers; a missing part counts as 0.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        c = compare_versions(a, b)
        out.append("FIRST" if c > 0 else "SECOND" if c < 0 else "SAME")
    sys.stdout.write("\n".join(out) + "\n")


main()
