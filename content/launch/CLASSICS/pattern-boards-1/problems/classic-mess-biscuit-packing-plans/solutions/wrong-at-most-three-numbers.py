def main():
    n = int(input())
    found = []
    a = 2
    while a * a <= n:
        if n % a == 0:
            rest = n // a
            b = a
            while b * b <= rest:
                if rest % b == 0:
                    found.append([a, b, rest // b])
                b += 1
            found.append([a, rest])
        a += 1
    found.sort()
    print(len(found))
    for plan in found:
        print(*plan)


main()
