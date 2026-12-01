import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    first = {}   # pair sum -> the first pair (k, l) that had it, as 0-based indices
    for j in range(n):
        aj = a[j]
        for i in range(j):
            s = a[i] + aj
            got = first.get(s)
            if got is None:
                first[s] = (i, j)   # viz: store
                continue
            k, l = got   # viz: clash
            if k != i and k != j and l != i and l != j:
                out.extend(["YES", f"{k + 1} {l + 1} {i + 1} {j + 1}"])   # viz: found
                sys.stdout.write("\n".join(out) + "\n")
                return
    out.append("NO")   # viz: none
    sys.stdout.write("\n".join(out) + "\n")


main()
