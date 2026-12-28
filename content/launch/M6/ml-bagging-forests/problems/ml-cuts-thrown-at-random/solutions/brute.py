import sys


def variance(values):
    mean = sum(values) / len(values)
    return sum((v - mean) ** 2 for v in values) / len(values)


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        n, d, b, K, q, depth, min_rows = map(int, next(lines).split())
        X = [[float(v) for v in next(lines).split()] for _ in range(n)]
        y = [int(v) for v in next(lines).split()]
        answers = [0.0] * q
        trees = []
        for _ in range(b):
            U = [[float(v) for v in next(lines).split()] for _ in range(K)]
            nodes = [{"rows": list(range(n)), "level": 0}]
            k = 0
            while k < len(nodes):
                node = nodes[k]
                rows = node["rows"]
                ys = [y[i] for i in rows]
                node["mean"] = sum(ys) / len(ys)
                k += 1
                if node["level"] == depth or len(rows) < min_rows or min(ys) == max(ys):
                    continue
                best = None
                for j in range(d):
                    seen = [X[i][j] for i in rows]
                    lo, hi = min(seen), max(seen)
                    if lo == hi:
                        continue
                    cut = lo + U[k - 1][j] * (hi - lo)
                    a = [i for i in rows if X[i][j] <= cut]
                    c = [i for i in rows if X[i][j] > cut]
                    fall = variance(ys) - len(a) / len(rows) * variance([y[i] for i in a]) - len(c) / len(rows) * variance([y[i] for i in c])
                    if best is None or fall > best[0] + 1e-9:
                        best = (fall, j, cut, a, c)
                if best is None:
                    continue
                node["ask"] = best[1:3]
                node["children"] = (len(nodes), len(nodes) + 1)
                nodes.append({"rows": best[3], "level": node["level"] + 1})
                nodes.append({"rows": best[4], "level": node["level"] + 1})
            trees.append(nodes)
        for i in range(q):
            x = [float(v) for v in next(lines).split()]
            for nodes in trees:
                node = nodes[0]
                while "ask" in node:
                    j, cut = node["ask"]
                    node = nodes[node["children"][0 if x[j] <= cut else 1]]
                answers[i] += node["mean"]
        print(" ".join("%.8f" % (a / b) for a in answers))


main()
