def main():
    q = int(input())
    for t in input().split()[:q]:
        print(sum(int(ch) for ch in t if ch in "2468"))


main()
