def main():
    for _ in range(int(input())):
        start, end, k, loop = map(int, input().split())
        gaps = k if loop == 1 else k - 1
        out = []
        for i in range(k):
            out.append("%.4f" % ((start * gaps + (end - start) * i) / gaps))
        print(*out)


main()
