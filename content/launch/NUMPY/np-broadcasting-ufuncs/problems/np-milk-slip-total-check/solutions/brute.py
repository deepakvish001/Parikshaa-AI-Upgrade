def paise(word):
    return int(round(float(word) * 100))


def main():
    t = int(input())
    for _ in range(t):
        f, k = map(int, input().split())
        totals = [sum(paise(w) for w in input().split()) for _ in range(f)]
        written = [paise(w) for w in input().split()]
        bad = [i for i in range(f) if totals[i] != written[i]]
        print(*bad) if bad else print(-1)


main()
