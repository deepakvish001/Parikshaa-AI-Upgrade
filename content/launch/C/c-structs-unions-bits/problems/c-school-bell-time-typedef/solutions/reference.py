def main():
    h, m, n = map(int, input().split())
    lengths = list(map(int, input().split()))
    start = h * 60 + m
    now = start
    for x in lengths:
        now += x
        print("%02d:%02d" % (now // 60 % 24, now % 60))
    print("%02d:%02d %02d:%02d" % (start // 60, start % 60, now // 60 % 24, now % 60))


main()
