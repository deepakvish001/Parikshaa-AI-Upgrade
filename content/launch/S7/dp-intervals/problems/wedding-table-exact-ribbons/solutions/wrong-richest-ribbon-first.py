import sys


def main():
    data = sys.stdin.read().split()
    n, k, t = int(data[0]), int(data[1]), data[2]
    v = [int(x) for x in data[3:]]
    pairs = sorted(((v[i] * v[j], i, j) for i in range(n) for j in range(i + 1, n) if t[i] != t[j]), reverse=True)
    used, chosen, joy = set(), [], 0
    for worth, i, j in pairs:
        if len(chosen) == k:
            break
        if i in used or j in used or any((a < i < b) != (a < j < b) for a, b in chosen):
            continue
        chosen.append((i, j))
        used.update((i, j))
        joy += worth
    print(joy if len(chosen) == k else -1)


main()
