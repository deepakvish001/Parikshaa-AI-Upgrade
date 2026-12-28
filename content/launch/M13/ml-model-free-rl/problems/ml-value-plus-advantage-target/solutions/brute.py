import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count):
        nonlocal at
        at += count
        return [float(x) for x in data[at - count:at]]

    for _ in range(int(data[0])):
        B, A = (int(x) for x in take(2))
        gamma, kappa = take(2)
        loss, rows = 0.0, []
        for _ in range(B):
            now, can = take(1 + A), take(A)
            act, r, flag = take(3)
            act = int(act)
            on, tg, free = take(1 + A), take(1 + A), take(A)
            y = r
            if flag != 1:
                able = [j for j in range(A) if free[j] == 1]
                b = able[0]
                for j in able:
                    if on[1 + j] > on[1 + b]:
                        b = j
                y += gamma * (tg[0] + tg[1 + b] - sum(tg[1 + j] for j in able) / len(able))
            able = [j for j in range(A) if can[j] == 1]
            q = now[0] + now[1 + act] - sum(now[1 + j] for j in able) / len(able)
            d = q - y
            if abs(d) <= kappa:
                loss += d * d / 2
                slope = d
            else:
                loss += kappa * (abs(d) - kappa / 2)
                slope = kappa if d > 0 else -kappa
            grad = [slope] + [0.0] * A
            for j in able:
                grad[1 + j] -= slope / len(able)
            grad[1 + act] += slope
            rows.append([y] + [g / B for g in grad])
        print("%.6f" % (loss / B))
        for row in rows:
            print(" ".join("%.6f" % x for x in row))


main()
