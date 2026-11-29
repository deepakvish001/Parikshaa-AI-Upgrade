import sys

out = []
line = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    for i in range(q):
        p = int(data[1 + 2 * i])
        x = int(data[2 + 2 * i])
        # list.insert shifts everything from index p - 1 one slot right: O(size), done in C by 1 memmove.
        line.insert(p - 1, x)   # viz: ins
    for x in line:
        out.append(str(x))   # viz: emit
    sys.stdout.write(" ".join(out) + "\n")


main()
