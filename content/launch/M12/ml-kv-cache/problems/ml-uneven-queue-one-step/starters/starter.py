import sys
import numpy as np


def one_step(K, V, lens, active, x, Wq, Wk, Wv, Wo, h):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, d, h, m = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for rows in (m, d, d, d, d):
            tables.append(np.array(data[at:at + rows * d], dtype=np.float64).reshape(rows, d))
            at += rows * d
        E, Wq, Wk, Wv, Wo = tables
        prompts, news = [], []
        for _ in range(b):
            p, g = int(data[at]), int(data[at + 1])
            tokens = np.array(data[at + 2:at + 2 + p + g], dtype=np.int64)
            at += 2 + p + g
            prompts.append(tokens[:p])
            news.append(tokens[p:])
        T = max(len(p) + len(g) for p, g in zip(prompts, news))
        K = np.full((b, T, d), 3.0)
        V = np.full((b, T, d), -70.0)
        for r in range(b):
            K[r, :len(prompts[r])] = E[prompts[r]] @ Wk
            V[r, :len(prompts[r])] = E[prompts[r]] @ Wv
        lens = np.array([len(p) for p in prompts])
        total = np.zeros((b, d))
        for step in range(max(len(g) for g in news)):
            active = np.array([step < len(g) for g in news])
            x = np.array([E[g[step]] if step < len(g) else np.full(d, 9.0) for g in news])
            total += one_step(K, V, lens, active, x, Wq, Wk, Wv, Wo, h)
        for r in range(b):
            print(int(lens[r]), " ".join("%.6f" % v for v in total[r]))


main()
