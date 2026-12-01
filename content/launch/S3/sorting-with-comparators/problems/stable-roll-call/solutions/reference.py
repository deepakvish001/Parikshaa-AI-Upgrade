import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = []
    for i in range(n):
        p.append((data[1 + 2 * i].decode(), int(data[2 + 2 * i])))
    # Python's sort is stable: children with the same class keep their input order.
    # The key is only the class, so the names are never compared.
    p.sort(key=lambda q: q[1])                                    # viz: sorted
    for name, c in p:
        out.append(name + " " + str(c))                           # viz: put
    sys.stdout.write("\n".join(out) + "\n")


main()
