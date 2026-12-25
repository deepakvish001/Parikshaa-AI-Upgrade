def main():
    for _ in range(int(input())):
        a = list(map(int, input().split()))
        first, k, tokens = a[0], a[1], a[2:]
        cap = calls = 0
        while cap < k:
            cap = cap * 2 if cap else first
            calls += 1
        print(k, cap, calls, 1 if k else 0, sum(tokens))


main()
