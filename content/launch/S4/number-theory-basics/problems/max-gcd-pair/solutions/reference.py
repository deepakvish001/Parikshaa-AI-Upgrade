import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    M = max(a)
    # cnt[v] = how many ribbons have length v (repeats count separately).
    cnt = [0] * (M + 1)
    for v in a:
        cnt[v] += 1
    # The largest d with at least 2 lengths that are multiples of d is the largest gcd of a pair.
    # Walking the multiples d, 2d, 3d, ... for every d costs M/1 + M/2 + ... = O(M log M).
    best = 1
    for d in range(M, 0, -1):
        multiples = sum(cnt[d::d])  # viz: try
        if multiples >= 2:
            best = d  # viz: found
            break
    # Any 2 multiples of best have gcd exactly best, so the answer pair is the first 2 of them.
    first = [i + 1 for i in range(n) if a[i] % best == 0][:2]
    sys.stdout.write(f"{best} {first[0]} {first[1]}\n")


main()
