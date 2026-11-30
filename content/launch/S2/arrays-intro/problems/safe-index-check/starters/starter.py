import sys


def is_valid_index(a, k):
    # Return True if k is the index of a real box of a, else False.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    q = int(data[1 + n])
    out = []
    for t in range(q):
        k = int(data[2 + n + t])
        if is_valid_index(a, k):
            out.append(str(a[k]))
        else:
            out.append("INVALID")
    sys.stdout.write("\n".join(out) + "\n")


main()
