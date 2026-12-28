import sys
import numpy as np


def night_scores(starts, trans, emits, sounds):
    with np.errstate(divide="ignore"):
        now, move, emit = np.log(starts), np.log(trans), np.log(emits)

    def log_add(x):
        top = x.max(axis=1)
        safe = np.where(np.isfinite(top), top, 0.0)
        with np.errstate(divide="ignore"):
            return safe + np.log(np.exp(x - safe[:, None]).sum(axis=1))

    now = starts.copy()
    logs = np.zeros(len(starts))
    for minute, o in enumerate(sounds):
        if minute:
            now = np.einsum("ki,kij->kj", now, trans)
        if o >= 0:
            now = now * emits[:, :, o]
        total = now.sum(axis=1)
        with np.errstate(divide="ignore"):
            logs = logs + np.log(total)
        now = now / np.where(total > 0, total, 1.0)[:, None]
    top = logs.max()
    if not np.isfinite(top):
        return logs, -1
    return logs, int(np.argmax(logs >= top - 1e-6))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, S, M, n = [int(x) for x in data[at:at + 4]]
        at += 4
        size = S * (1 + S + M)
        v = np.array(data[at:at + K * size], dtype=np.float64).reshape(K, size)
        at += K * size
        starts = v[:, :S].copy()
        trans = v[:, S:S + S * S].reshape(K, S, S).copy()
        emits = v[:, S + S * S:].reshape(K, S, M).copy()
        sounds = np.array(data[at:at + n], dtype=np.int64)
        at += n
        logs, best = night_scores(starts, trans, emits, sounds)
        print(" ".join("impossible" if v == -np.inf else "%.6f" % v for v in logs), best)


main()
