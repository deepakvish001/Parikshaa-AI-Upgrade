import sys
import math


def stretch(x):
    size = math.exp(abs(x)) - 1
    return size if x >= 0 else -size


def soft(row):
    top = max(row)
    total = sum(math.exp(x - top) for x in row)
    logs = [x - top - math.log(total) for x in row]
    return [math.exp(x) for x in logs], logs


def spread(y, bins):
    out = [0.0] * len(bins)
    if y <= bins[0]:
        out[0] = 1.0
    elif y >= bins[-1]:
        out[-1] = 1.0
    else:
        for k in range(len(bins) - 1):
            if bins[k] <= y < bins[k + 1]:
                out[k] = (bins[k + 1] - y) / (bins[k + 1] - bins[k])
                out[k + 1] = 1 - out[k]
    return out


def percentile(values, p):
    values = sorted(values)
    place = p / 100 * (len(values) - 1)
    low = min(int(math.floor(place)), len(values) - 1)
    high = min(low + 1, len(values) - 1)
    return values[low] + (place - low) * (values[high] - values[low])


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, width):
        nonlocal at
        out = [[float(x) for x in data[at + i * width:at + i * width + width]] for i in range(rows)]
        at += rows * width
        return out

    for _ in range(int(data[0])):
        U, B, H, K, A = (int(x) for x in data[at:at + 5])
        at += 5
        Z, gamma, lam, decay, eta = take(1, 5)[0]
        bins = [stretch(-Z + 2 * Z * k / (K - 1)) for k in range(K)]
        S = 0.0
        for _ in range(U):
            m, e = take(B, H), take(B, H)
            critic, actor = take(B * (H + 1), K), take(B * H, A + 1)
            everything, plan = [], []
            for b in range(B):
                rows = [soft(critic[b * (H + 1) + s]) for s in range(H + 1)]
                v = [sum(q * x for q, x in zip(row[0], bins)) for row in rows]
                R = [0.0] * H + [v[H]]
                for s in range(H - 1, -1, -1):
                    go = 1 / (1 + math.exp(-e[b][s]))
                    R[s] = stretch(m[b][s]) + gamma * go * ((1 - lam) * v[s + 1] + lam * R[s + 1])
                everything += R[:H]
                plan.append((rows, v, R))
            S = decay * S + (1 - decay) * (percentile(everything, 95) - percentile(everything, 5))
            n = B * H
            C = J = curve = push_c = push_a = 0.0
            for b in range(B):
                rows, v, R = plan[b]
                for s in range(H):
                    y = R[s]
                    curve += (math.log(abs(y) + 1) if y >= 0 else -math.log(abs(y) + 1)) / n
                    q, logq = rows[s]
                    target = spread(y, bins)
                    C -= sum(w * l for w, l in zip(target, logq)) / n
                    for j in range(K):
                        slope = -sum(target[k] * ((1.0 if k == j else 0.0) - q[j]) for k in range(K)) / n
                        push_c += slope * slope
                    line = actor[b * H + s]
                    act = int(line[A])
                    pi, logpi = soft(line[:A])
                    gain = (y - v[s]) / max(1.0, S)
                    J -= (gain * logpi[act] - eta * sum(p * l for p, l in zip(pi, logpi))) / n
                    for j in range(A):
                        d_log = (1.0 if act == j else 0.0) - pi[j]
                        d_ent = 0.0
                        for i in range(A):
                            d_pi = pi[i] * ((1.0 if i == j else 0.0) - pi[j])
                            d_ent -= d_pi * (logpi[i] + 1)
                        slope = -(gain * d_log + eta * d_ent) / n
                        push_a += slope * slope
            print(" ".join("%.8f" % x for x in (S, curve, C, J, math.sqrt(push_c), math.sqrt(push_a))))
            print(" ".join("%.8f" % x for x in plan[0][2][:H]))


main()
