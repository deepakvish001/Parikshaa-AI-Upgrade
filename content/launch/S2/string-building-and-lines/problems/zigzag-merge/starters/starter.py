import sys


def zigzag_merge(a, b):
    # Return a[0] b[0] a[1] b[1] ... as long as both words have a letter at that index,
    # then add the rest of the longer word. Example: zigzag_merge("riya", "aman") is "raimyaan".
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k]
        b = data[2 + 2 * k]
        out.append(zigzag_merge(a, b))
    sys.stdout.write("\n".join(out) + "\n")


main()
