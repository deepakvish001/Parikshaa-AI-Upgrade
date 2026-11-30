import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = []
    for i in range(n):
        a.append(int(data[1 + i]))                                # viz: read
    a.sort()                                                      # viz: sorted
    # n is odd, so there is one middle place. With 0-based indexes it is n // 2:
    # exactly n // 2 scores sit on each side of it.
    mid = n // 2
    out.append(str(a[mid]))                                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
