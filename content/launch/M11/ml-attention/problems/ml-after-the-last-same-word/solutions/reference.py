import sys
import numpy as np


def wire_layer(words, longest):
    D = 2 * words + longest
    d = words + 1
    step = 6.0 * np.sqrt(d)
    match = step * longest
    each = np.arange(words)
    WQ, WK = np.zeros((D, d)), np.zeros((D, d))
    WQ[each, each] = match
    WQ[each, words] = 1.0
    WK[words + each, each] = 1.0
    WK[2 * words:, words] = step * np.arange(longest)
    WV = np.zeros((D, words))
    WV[each, each] = 1.0
    WO = np.eye(words)
    return WQ, WK, WV, WO


def refuse(M, rows, cols):
    """The reason why a matrix cannot be used, or None."""
    if M.ndim != 2 or M.shape[0] != rows or not 1 <= M.shape[1] <= cols:
        return "wrong shape"
    if not (np.abs(M) <= 1000000).all():
        return "an entry is too large"
    return None


def run_layer(text, words, longest, WQ, WK, WV, WO):
    n = len(text)
    place = np.arange(n)
    X = np.zeros((n, 2 * words + longest))
    X[place, text] = 1.0
    X[place[1:], words + text[:-1]] = 1.0
    X[place, 2 * words + place] = 1.0
    S = (X @ WQ) @ (X @ WK).T / np.sqrt(WQ.shape[1])
    S = np.where(place[None, :] <= place[:, None], S, -np.inf)
    A = np.exp(S - S.max(axis=1, keepdims=True))
    A = A / A.sum(axis=1, keepdims=True)
    return np.argmax(A @ (X @ WV) @ WO, axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        words, longest, s = (int(x) for x in data[at:at + 3])
        at += 3
        D = 2 * words + longest
        WQ, WK, WV, WO = (np.asarray(M, dtype=np.float64) for M in wire_layer(words, longest))
        bad = refuse(WQ, D, D) or refuse(WK, D, D) or refuse(WV, D, D) or refuse(WO, WV.shape[1], words)
        if bad or WQ.shape != WK.shape or WO.shape[1] != words:
            print(bad or "wrong shape")
            return
        for _ in range(s):
            n = int(data[at])
            text = data[at + 1:at + 1 + n]
            at += 1 + n
            print(" ".join(map(str, run_layer(text, words, longest, WQ, WK, WV, WO).tolist())))


main()
