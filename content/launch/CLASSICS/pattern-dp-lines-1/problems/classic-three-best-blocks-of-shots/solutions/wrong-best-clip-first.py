import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    window = [sum(a[:k])]
    for i in range(1, n - k + 1):
        window.append(window[-1] + a[i + k - 1] - a[i - 1])
    order = sorted(range(len(window)), key=lambda i: (-window[i], i))
    chosen = []
    for i in order:
        if all(abs(i - j) >= k for j in chosen):
            chosen.append(i)
        if len(chosen) == 3:
            break
    if len(chosen) < 3:
        chosen = [0, k, 2 * k]
    print(*[i + 1 for i in sorted(chosen)])


main()
