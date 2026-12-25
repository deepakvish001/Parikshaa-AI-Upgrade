def main():
    a, cap = [], 0
    for _ in range(int(input())):
        p = list(map(int, input().split()))
        r = 0
        if p[0] == 1:
            if len(a) == cap:
                cap = cap * 2 if cap else 1
            a.append(p[1])
        elif p[0] == 2:
            if a:
                r = a.pop()
                if cap > 1 and len(a) <= cap // 4:
                    cap //= 2
            else:
                r = -1
        elif p[0] == 3:
            r = a[p[1]] if p[1] < len(a) else -1
        else:
            a, cap = [], 0
        print(r, len(a), cap, 1 if cap else 0)
    print(0)


main()
