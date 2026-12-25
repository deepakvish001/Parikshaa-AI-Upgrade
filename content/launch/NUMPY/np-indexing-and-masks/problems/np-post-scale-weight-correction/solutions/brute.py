def main():
    t = int(input())
    for _ in range(t):
        n, lo, hi, step = map(int, input().split())
        w = list(map(int, input().split()))
        changed = 0
        for i in range(n):
            if w[i] < lo:
                w[i] += step
                changed += 1
            elif w[i] > hi:
                w[i] -= step
                changed += 1
        print(changed, *w)


main()
