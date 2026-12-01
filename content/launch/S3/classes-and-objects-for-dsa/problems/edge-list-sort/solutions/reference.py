import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    m = int(data[0])
    edges = []
    for i in range(m):
        u = int(data[1 + 3 * i])
        v = int(data[2 + 3 * i])
        w = int(data[3 + 3 * i])
        # A tuple compares field by field, like operator< in C++: first w, then u, then v.
        edges.append((w, u, v))   # viz: read
    edges.sort()   # viz: sort
    for w, u, v in edges:
        out.append(f"{u} {v} {w}")   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
