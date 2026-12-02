import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    c = [int(t) for t in data[1:1 + m]]
    # If "largest token first" ever fails, it already fails below c[m-2] + c[m-1] (proof in the editorial).
    limit = c[m - 2] + c[m - 1] if m >= 2 else 1
    best = [0] * limit    # best[x]: the fewest tokens for amount x
    greedy = [0] * limit  # greedy[x]: the tokens the "largest first" rule uses for x
    top = 0               # index of the largest token value <= x
    for x in range(1, limit):
        while top + 1 < m and c[top + 1] <= x:
            top += 1
        greedy[x] = 1 + greedy[x - c[top]]
        best[x] = 1 + min(best[x - v] for v in c[:top + 1])
        if greedy[x] > best[x]:  # viz: compare
            sys.stdout.write(f"{x}\n")  # viz: found
            return
    sys.stdout.write("-1\n")


main()
