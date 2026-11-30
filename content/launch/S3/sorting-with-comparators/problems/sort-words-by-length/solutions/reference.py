import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [t.decode() for t in data[1:1 + n]]
    # The key is a tuple: first the length, then the word itself. Tuples compare part by part,
    # so the word only decides when the lengths are equal.
    w.sort(key=lambda s: (len(s), s))                             # viz: sorted
    for x in w:
        out.append(x)                                             # viz: put
    sys.stdout.write(" ".join(out) + "\n")


main()
