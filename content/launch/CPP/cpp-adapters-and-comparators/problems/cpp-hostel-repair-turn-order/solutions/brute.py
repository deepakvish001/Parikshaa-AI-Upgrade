def main():
    wait = []
    n = 0
    for _ in range(int(input())):
        a = input().split()
        if a[0] == "1":
            n += 1
            wait.append((int(a[1]), int(a[2]), n))
        elif wait:
            best = wait[0]
            for r in wait[1:]:
                if (-r[0], r[1], r[2]) < (-best[0], best[1], best[2]):
                    best = r
            wait.remove(best)
            print(best[2])
        else:
            print(-1)


main()
