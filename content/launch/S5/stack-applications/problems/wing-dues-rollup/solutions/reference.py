import sys


def report_order(n, kids, dues, par):
    # Postorder with our own stack of frames. A frame is (person v, k): v has already
    # handled her first k juniors. tot[v] starts as v's own dues and collects the
    # totals of her juniors as they report.
    tot = [0] * (n + 1)
    for v in range(1, n + 1):
        tot[v] = dues[v]
    out = []
    sv = [1]  # the person of each frame
    sk = [0]  # how many juniors that person has handled
    while sv:
        v, k = sv[-1], sk[-1]
        if k < len(kids[v]):
            sk[-1] = k + 1
            c = kids[v][k]
            sv.append(c)
            sk.append(0)  # viz: down
        else:
            sv.pop()
            sk.pop()
            out.append((v, tot[v]))  # viz: report
            if v != 1:
                tot[par[v]] += tot[v]
    return out


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    par = [0, 0] + [int(x) for x in data[1:n]]
    dues = [0] + [int(x) for x in data[n:2 * n]]
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[par[i]].append(i)  # i grows, so every list is increasing
    res = report_order(n, kids, dues, par)
    sys.stdout.write("\n".join(f"{v} {t}" for v, t in res) + "\n")


main()
