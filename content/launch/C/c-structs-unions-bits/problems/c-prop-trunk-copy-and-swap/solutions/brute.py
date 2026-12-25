import sys

def main():
    t = sys.stdin.read().split()
    n, q = int(t[0]), int(t[1])
    p = 2
    k = []
    for _ in range(n):
        k.append(t[p:p + 5])
        p += 5
    out = []
    for _ in range(q):
        c = t[p]
        i = int(t[p + 1]) - 1
        p += 2
        if c == "C":
            k[int(t[p]) - 1] = list(k[i])
            p += 1
        elif c == "S":
            j = int(t[p]) - 1
            p += 1
            k[i], k[j] = k[j], k[i]
        elif c == "R":
            k[i] = [t[p]] + k[i][1:]
            p += 1
        elif c == "W":
            k[i][int(t[p])] = t[p + 1]
            p += 2
        else:
            out.append(" ".join(k[i]))
    for x in k:
        out.append(" ".join(x))
    print("\n".join(out))

main()
