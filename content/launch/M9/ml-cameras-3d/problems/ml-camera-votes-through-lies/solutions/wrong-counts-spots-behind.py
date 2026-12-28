import sys
import numpy as np


def fit(p, q):
    """The least-squares matrix of 4 or more matches; c is above 0 at the first of them."""
    def rescale(points):
        middle = points.mean(axis=0)
        k = np.sqrt(2) / np.sqrt(((points - middle) ** 2).sum(axis=1)).mean()
        return np.array([[k, 0, -k * middle[0]], [0, k, -k * middle[1]], [0, 0, 1]])

    ones = np.ones((len(p), 1))
    A, B = rescale(p), rescale(q)
    a, b = np.hstack((p, ones)) @ A.T, np.hstack((q, ones)) @ B.T
    zero = np.zeros_like(a)
    rows = np.vstack((np.hstack((a, zero, -b[:, :1] * a)), np.hstack((zero, a, -b[:, 1:2] * a))))
    G = np.linalg.eigh(rows.T @ rows)[1][:, 0].reshape(3, 3)
    H = np.linalg.inv(B) @ G @ A
    H = H / np.sqrt((H ** 2).sum())
    return H if H[2] @ np.append(p[0], 1.0) > 0 else -H


def elect_matrix(first, second, samples, limit, flat, miss, asks):
    n = len(first)
    p = np.column_stack((first, np.ones(n)))
    q = np.column_stack((second, np.ones(n)))

    def areas(points):
        # D for the triples without match 0, 1, 2 and 3 of each sample
        out = []
        for i, j, k in ((1, 2, 3), (0, 2, 3), (0, 1, 3), (0, 1, 2)):
            a, b = points[:, j] - points[:, i], points[:, k] - points[:, i]
            out.append(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0])
        return np.stack(out, axis=1)

    def voters(H):
        # H has the shape (h, 3, 3), the answer (h, n)
        abc = H @ p.T
        c = abc[:, 2]
        ahead = c > 0
        safe = np.where(ahead, c, 1.0)
        far = (abc[:, 0] / safe - second[:, 0]) ** 2 + (abc[:, 1] / safe - second[:, 1]) ** 2
        safe = np.where(c == 0, 1.0, c)
        far = (abc[:, 0] / safe - second[:, 0]) ** 2 + (abc[:, 1] / safe - second[:, 1]) ** 2
        return far <= limit * limit

    best = best_votes = looked = 0
    chosen = None
    done = False
    for start in range(0, len(samples), 128):
        block = samples[start:start + 128]
        d, e = areas(first[block]), areas(second[block])
        good = ((np.abs(d) >= flat) & (np.abs(e) >= flat) & (d * e > 0)).all(axis=1)
        counts = np.zeros(len(block), dtype=np.int64)
        if good.any():
            d, e, use = d[good], e[good], block[good]
            multiple = (e[:, :3] / e[:, 3:]) / (d[:, :3] / d[:, 3:])
            P = p[use[:, :3]].transpose(0, 2, 1)
            Q = q[use[:, :3]].transpose(0, 2, 1)
            vote = voters((Q * multiple[:, None, :]) @ np.linalg.inv(P))
            counts[good] = vote.sum(axis=1)
            place = np.cumsum(good) - 1
        for i, votes in enumerate(counts.tolist()):
            looked += 1
            if votes > best_votes:
                best, best_votes, chosen = looked, votes, vote[place[i]]
            if (1 - (best_votes / n) ** 4) ** looked <= miss:
                done = True
                break
        if done:
            break
    if best == 0:
        return 0, looked, 0, 0, np.zeros((len(asks), 2))
    H = fit(first[chosen], second[chosen])
    abc = np.column_stack((asks, np.ones(len(asks)))) @ H.T
    return best, looked, best_votes, int(voters(H[None]).sum()), abc[:, :2] / abc[:, 2:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, s, k = [int(x) for x in data[at:at + 3]]
        limit, flat, miss = [float(x) for x in data[at + 3:at + 6]]
        at += 6
        rows = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        samples = np.array(data[at:at + 4 * s], dtype=np.int64).reshape(s, 4)
        at += 4 * s
        asks = np.array(data[at:at + 2 * k], dtype=np.float64).reshape(k, 2)
        at += 2 * k
        best, looked, before, after, spots = elect_matrix(rows[:, :2].copy(), rows[:, 2:].copy(), samples, limit, flat, miss, asks)
        print(best, looked, before, after)
        for u, v in (np.round(spots, 9) + 0.0).tolist():
            print("%.6f %.6f" % (u, v))


main()
