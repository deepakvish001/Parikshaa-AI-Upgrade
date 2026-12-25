import sys


def run_show(n, ops):
    # ops is a list of (t, a, b). Return the answers of the questions.
    pic = list(range(1, n + 1))
    at = [0] * (n + 1)
    for i in range(n):
        at[i + 1] = i
    d, off, out = 1, 0, []
    for t, a, b in ops:
        if t == 1:
            off = (off + a) % n  # viz: move
        elif t == 2:
            d, off = -d, (n - 1 - off) % n  # viz: mirror
        elif t == 3:
            i = d * (a - 1 - off) % n
            j = d * (b - 1 - off) % n
            pic[i], pic[j] = pic[j], pic[i]
            at[pic[i]], at[pic[j]] = i, j  # viz: swap
        elif t == 4:
            out.append(pic[d * (a - 1 - off) % n])  # viz: place
        else:
            out.append((d * at[a] + off) % n + 1)  # viz: find
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    ops = [tuple(int(x) for x in data[2 + 3 * j:5 + 3 * j]) for j in range(q)]
    print("\n".join(map(str, run_show(n, ops))))


main()
