import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(t) for t in data[1:1 + n]]
    # Python ints never overflow, and reverse=True sorts from the largest down.
    h.sort(reverse=True)                                          # viz: sorted
    for x in h:
        out.append(str(x))                                        # viz: put
    sys.stdout.write(" ".join(out) + "\n")


main()
