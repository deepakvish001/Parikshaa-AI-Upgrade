def percent(s, b):
    if s == 0:
        return -1.0
    return 100 * (s - b) / s


def main():
    t = int(input())
    for _ in range(t):
        f, m = map(int, input().split())
        sent = [list(map(int, input().split())) for _ in range(f)]
        billed = [list(map(int, input().split())) for _ in range(f)]
        for i in range(f):
            print(" ".join("%.2f" % percent(sent[i][j], billed[i][j]) for j in range(m)))
        print(" ".join("%.2f" % percent(sum(sent[i]), sum(billed[i])) for i in range(f)))


main()
