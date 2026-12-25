def main():
    s, q = map(int, input().split())
    for _ in range(q):
        w, k = map(int, input().split())
        got = 0
        for _ in range(w):
            if s >= k:
                s -= k
                got += 1
        print(got, s)


main()
