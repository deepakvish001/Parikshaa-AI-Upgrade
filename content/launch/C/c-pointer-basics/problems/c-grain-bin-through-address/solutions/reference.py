def main():
    bins = [int(x) for x in input().split()]
    for _ in range(int(input())):
        which, kg = map(int, input().split())
        bins[which - 1] = max(0, bins[which - 1] + kg)
        print(bins[0], bins[1])


main()
