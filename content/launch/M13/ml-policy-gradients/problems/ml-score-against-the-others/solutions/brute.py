import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, T, V = (int(v) for v in data[at:at + 3])
        at += 3
        slogans = []
        for _ in range(N):
            g, r = int(data[at]), float(data[at + 1])
            at += 2
            tokens = [int(v) for v in data[at:at + T]]
            mask = [int(v) for v in data[at + T:at + 2 * T]]
            at += 2 * T
            rows = [[float(v) for v in data[at + k * V:at + (k + 1) * V]] for k in range(T)]
            at += T * V
            slogans.append((g, r, tokens, mask, rows))
        advantage, sizes, stalls = [], [], set()
        for i in range(N):
            others = [s[1] for j, s in enumerate(slogans) if j != i and s[0] == slogans[i][0]]
            sizes.append(len(others) + 1)
            if others:
                stalls.add(slogans[i][0])
                advantage.append(slogans[i][1] - math.fsum(others) / len(others))
            else:
                advantage.append(0.0)
        loss, lines = 0.0, []
        for i, (_, _, tokens, mask, rows) in enumerate(slogans):
            out = []
            for k in range(T):
                if mask[k] == 0 or sizes[i] == 1:
                    out += [0.0] * V
                    continue
                top = max(rows[k])
                e = [math.exp(z - top) for z in rows[k]]
                total = math.fsum(e)
                share = advantage[i] / sizes[i] / len(stalls)
                loss -= share * (rows[k][tokens[k]] - top - math.log(total))
                for j in range(V):
                    out.append(share * (e[j] / total - (1.0 if j == tokens[k] else 0.0)))
            lines.append(out)
        print("%.6f" % (round(loss, 6) + 0.0))
        print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in advantage))
        for out in lines:
            print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in out))


main()
