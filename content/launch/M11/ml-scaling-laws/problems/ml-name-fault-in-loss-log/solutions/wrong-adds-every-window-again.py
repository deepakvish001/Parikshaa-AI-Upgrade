import sys


def name_the_fault(train, val, w, blow, gap, p, gain):
    n = len(train)
    T, V = {}, {}
    least = None
    for i in range(1, n + 1):
        if train[i - 1] == -1 or val[i - 1] == -1:
            return "diverged", i
        if i >= w:
            T[i] = sum(train[i - w:i])
            V[i] = sum(val[i - w:i])
            least = T[i] if least is None else min(least, T[i])
            if T[i] > blow * least:
                return "diverged", i
    m = min(range(w, n + 1), key=lambda i: V[i])
    if 100 * V[n] >= (100 + gap) * V[m] and T[n] < T[m]:
        return "overfits", m
    i = n
    while i >= w + p and 100 * (T[i - p] - T[i]) < gain * T[i - p]:
        i -= 1
    if i < n:
        return "flat", i + 1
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
        print(*name_the_fault(train, val, w, blow, gap, p, gain))


main()
