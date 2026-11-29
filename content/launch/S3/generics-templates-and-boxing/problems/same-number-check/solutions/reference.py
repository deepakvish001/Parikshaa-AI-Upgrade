import sys

out = []


def same(a, b):
    # == on Python ints compares values. Never use "is" for numbers.
    return a == b


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    for i in range(n):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])   # viz: read
        if same(a, b):
            out.append("YES")                                # viz: yes
        else:
            out.append("NO")                                 # viz: no
    sys.stdout.write("\n".join(out) + "\n")


main()
