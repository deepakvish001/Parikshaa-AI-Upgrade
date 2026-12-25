import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    x = data[1:1 + n]
    w = data[1 + n:]
    best = 0
    for mask in range(1, 1 << n):
        letters = 0
        reach = set()
        for i in range(n):
            if mask >> i & 1:
                letters += x[i]
                for j in (i - 1, i, i + 1):
                    if 0 <= j < n:
                        reach.add(j)
        clerks = sum(w[j] for j in reach)
        if letters and not clerks:
            print(-1)
            return
        if letters:
            best = max(best, (letters + clerks - 1) // clerks)
    print(best)


main()
