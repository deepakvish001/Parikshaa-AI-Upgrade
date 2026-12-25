def main():
    n, q = map(int, input().split())
    crew = []
    for _ in range(n):
        p = input().split()
        if p[0] == "C":
            crew.append((int(p[1]), 0))
        else:
            crew.append((int(p[1]), int(p[2]) * int(p[3])))
    for _ in range(q):
        i, d = map(int, input().split())
        rate, extra = crew[i - 1]
        plain = rate * d
        print(plain, plain + extra, plain, plain + extra)


main()
