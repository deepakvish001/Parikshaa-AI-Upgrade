def main():
    a, b, k = map(int, input().split())

    def bill(r):
        return r * 4 + 10

    print(bill(0), bill(a), bill(a + b), 1000 - bill(a), bill(b) * k, bill(max(a, b)))


main()
