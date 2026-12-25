import sys


def seat_benches(k, branch):
    # Return a list: the bench (from 1) of every student, using as few benches as possible.
    n = len(branch)
    order = sorted(range(n), key=lambda i: branch[i])
    biggest = 0
    run = 0
    for p in range(n):
        run = run + 1 if p > 0 and branch[order[p]] == branch[order[p - 1]] else 1
        biggest = max(biggest, run)
    b = max(biggest, (n + k - 1) // k)
    bench = [0] * n
    for p in range(n):
        bench[order[p]] = p % b + 1  # viz: deal
    return bench


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    branch = [int(x) for x in data[2:2 + n]]
    bench = seat_benches(k, branch)
    print(max(bench))
    print(*bench)


main()
