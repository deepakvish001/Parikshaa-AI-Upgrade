def main():
    n = int(input())
    jobs = [tuple(map(int, input().split())) for _ in range(n)]
    first = min((t for t, v, bad in jobs if bad), default=10 ** 9)
    for t, v, bad in jobs:
        if t < first:
            print("ok", v)
        elif t == first:
            print("error", v)
        else:
            print("stopped", 0)
    print("bags out 0")


main()
