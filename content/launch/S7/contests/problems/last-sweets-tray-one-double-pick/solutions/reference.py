import sys


def best_lead(v):
    n = len(v)
    one = [[0] * (n + 1) for _ in range(4)]
    two = [[0] * (n + 1) for _ in range(4)]
    for length in range(1, n + 1):
        now = [[0] * (n + 1) for _ in range(4)]
        for left in range(n - length + 1):
            right = left + length - 1  # viz: part
            for mine in (0, 1):
                for his in (0, 1):
                    after = one[his * 2 + mine]
                    best = max(v[left] - after[left + 1], v[right] - after[left])
                    if mine and length >= 2:
                        rest = two[his * 2]
                        best = max(best, v[left] + v[left + 1] - rest[left + 2], v[right] + v[right - 1] - rest[left])
                    now[mine * 2 + his][left] = best
        two, one = one, now
    return one[3][0]


def main():
    data = sys.stdin.read().split()
    print(best_lead([int(x) for x in data[1:]]))


main()
