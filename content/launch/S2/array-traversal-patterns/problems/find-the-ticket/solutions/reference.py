import sys


def find_ticket(a, x):
    # Linear search from box 0. Stop at the FIRST match and give its position (box + 1).
    for i in range(len(a)):
        if a[i] == x:  # viz: check
            return i + 1
    # Only after the loop: every box was checked and none matched.
    return -1  # viz: missing


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    q = int(data[1 + n])
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        out.append(str(find_ticket(a, x)))
    sys.stdout.write("\n".join(out) + "\n")


main()
