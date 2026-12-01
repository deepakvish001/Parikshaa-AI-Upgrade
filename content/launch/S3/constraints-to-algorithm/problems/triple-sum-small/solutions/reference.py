import sys

MAXP = 1000
out = []


def count_hampers(a, t):
    # cnt[p] = how many items before position j have price p.
    cnt = [0] * (MAXP + 1)
    total = 0
    n = len(a)
    for j in range(n):
        for k in range(j + 1, n):
            need = t - a[j] - a[k]
            if 0 <= need <= MAXP:
                total += cnt[need]                        # viz: add
        cnt[a[j]] += 1                                    # viz: seen
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    out.append(count_hampers(a, t))                       # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
