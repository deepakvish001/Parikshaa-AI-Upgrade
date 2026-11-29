import sys


def smallest_block(s):
    # Return the smallest p such that p divides len(s) and s is its first p characters
    # written again and again (for example "abab" -> 2, "abc" -> 3).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append(str(smallest_block(s)))
    sys.stdout.write("\n".join(out) + "\n")


main()
