import sys


def name(n, w, blow, gap, p, gain, train, val):
    T, V = {}, {}
    for i in range(1, n + 1):
        if train[i - 1] == -1 or val[i - 1] == -1:
            return "diverged", i
        if i >= w:
            T[i] = sum(train[i - w:i])
            V[i] = sum(val[i - w:i])
            if any(T[i] > blow * T[j] for j in range(w, i + 1)):
                return "diverged", i
    m = w
    for i in range(w, n + 1):
        if V[i] < V[m]:
            m = i
    if 100 * V[n] >= (100 + gap) * V[m] and T[n] < T[m]:
        return "overfits", m
    first = None
    i = n
    while i >= w + p and 100 * (T[i - p] - T[i]) < gain * T[i - p]:
        first = i
        i -= 1
    if first is not None:
        return "flat", first
    return "learning", n


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, w, blow, gap, p, gain = data[at:at + 6]
        at += 6
        train = data[at:at + n]
        val = data[at + n:at + 2 * n]
        at += 2 * n
        print(*name(n, w, blow, gap, p, gain, train, val))


main()
