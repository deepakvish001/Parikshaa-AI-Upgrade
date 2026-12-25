def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b, k = next(data), next(data), next(data), next(data)
        if t == 1:
            load[a - 1] = b
            continue
        order = sorted(range(a - 1, b), key=lambda i: -load[i])
        chosen = set()
        for i in order:
            if len(chosen) < k and i - 1 not in chosen and i + 1 not in chosen:
                chosen.add(i)
        print(sum(load[i] for i in chosen) if len(chosen) == k else -1)


import sys
main()
