def main():
    t = int(input())
    for _ in range(t):
        n, l, r, k = map(int, input().split())
        belt = list(map(int, input().split()))
        picked = []
        p = r
        while p >= l:
            picked.append(p - 1)
            p -= k
        print(len(picked), *[belt[i] for i in picked])
        for i in picked:
            belt[i] += 1000
        print(*belt)


main()
