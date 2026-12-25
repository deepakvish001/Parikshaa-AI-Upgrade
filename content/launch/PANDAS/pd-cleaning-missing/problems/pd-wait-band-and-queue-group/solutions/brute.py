import sys
d = iter(map(int, sys.stdin.read().split()))
for _ in range(next(d)):
    n, a, b, k = next(d), next(d), next(d), next(d)
    w = [next(d) for _ in range(n)]
    group = [0] * n
    order = sorted(range(n), key=lambda i: (w[i], i))
    for place, i in enumerate(order):
        group[i] = place // (n // k) + 1
    out = []
    for i in range(n):
        if w[i] < a:
            word = "short"
        elif w[i] < b:
            word = "medium"
        else:
            word = "long"
        out.append(word + ":" + str(group[i]))
    print(*out)
