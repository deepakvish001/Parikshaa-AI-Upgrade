import sys

sys.setrecursionlimit(20000)


def first_index(a, i, x):
    # Base case 1: we walked past the end, so x is not in the array.
    if i == len(a):
        return -1  # viz: miss
    here = a[i]  # viz: look
    # Base case 2: found at i. It is the first one, because 0..i-1 were already checked.
    if here == x:
        return i  # viz: found
    # Leap of faith: first_index(a, i + 1, x) finds the first x in a[i+1..].
    return first_index(a, i + 1, x)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    q = int(data[1 + n])
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        answer = first_index(a, 0, x)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
