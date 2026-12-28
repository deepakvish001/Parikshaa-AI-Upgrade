import sys
import numpy as np


def symlog(x):
    return np.sign(x) * np.log1p(np.abs(x))


def symexp(x):
    return np.sign(x) * np.expm1(np.abs(x))


def two_hot(y, bins):
    y = np.clip(y, bins[0], bins[-1])
    k = np.clip(np.searchsorted(bins, y, side="right") - 1, 0, len(bins) - 2)
    low = (symlog(bins[k + 1]) - symlog(y)) / (symlog(bins[k + 1]) - symlog(bins[k]))
    out = np.zeros(y.shape + (len(bins),))
    np.put_along_axis(out, k[..., None], low[..., None], axis=-1)
    np.put_along_axis(out, k[..., None] + 1, 1 - low[..., None], axis=-1)
    return out


def returns(r, c, v, gamma, lam):
    H = r.shape[1]
    R = np.zeros(r.shape)
    after = v[:, H]
    for s in range(H - 1, -1, -1):
        after = r[:, s] + gamma * c[:, s] * ((1 - lam) * v[:, s + 1] + lam * after)
        R[:, s] = after
    return R


def log_softmax(x):
    x = x - x.max(axis=-1, keepdims=True)
    return x - np.log(np.exp(x).sum(axis=-1, keepdims=True))


def update(S, m, e, critic, actor, action, bins, gamma, lam, decay, eta):
    n = m.size
    logq = log_softmax(critic)
    v = np.exp(logq) @ bins
    R = returns(symexp(m), 1 / (1 + np.exp(-e)), v, gamma, lam)
    high, low = np.percentile(R, [95, 5])
    S = decay * S + (1 - decay) * (high - low)

    logq = logq[:, :-1]
    target = two_hot(R, bins)
    C = -(target * logq).sum() / n
    push_c = (np.exp(logq) - target) / n

    logpi = log_softmax(actor)
    pi = np.exp(logpi)
    entropy = -(pi * logpi).sum(axis=-1, keepdims=True)
    chosen = np.eye(actor.shape[-1])[action]
    gain = ((R - v[:, :-1]) / max(1.0, S))[..., None]
    J = -(gain * chosen * logpi).sum() / n - eta * entropy.sum() / n
    push_a = (eta * pi * (logpi + entropy) - gain * (chosen - pi)) / n
    size = lambda g: np.sqrt((g * g).sum())
    return [S, symlog(R).mean(), C, J, size(push_c), size(push_a)], R


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        n = int(np.prod(shape))
        out = np.array(data[at:at + n], dtype=np.float64).reshape(shape)
        at += n
        return out

    for _ in range(int(data[0])):
        U, B, H, K, A = (int(x) for x in take(5))
        Z, gamma, lam, decay, eta = (float(x) for x in take(5))
        bins = symexp(-Z + 2 * Z * np.arange(K) / (K - 1))
        S = 0.0
        for _ in range(U):
            m, e, critic = take(B, H), take(B, H), take(B, H + 1, K)
            table = take(B, H, A + 1)
            numbers, R = update(S, m, e, critic, table[..., :A], table[..., A].astype(int), bins, gamma, lam, decay, eta)
            S = numbers[0]
            print(" ".join("%.8f" % x for x in numbers))
            print(" ".join("%.8f" % x for x in R[0]))


main()
