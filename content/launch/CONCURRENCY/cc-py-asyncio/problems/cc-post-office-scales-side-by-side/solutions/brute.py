def main():
    n = int(input())
    items = [tuple(map(int, input().split())) for _ in range(n)]
    print(" ".join(str(w) for w, t in items) or "-")
    order = sorted(range(n), key=lambda i: items[i][1])
    print(" ".join(map(str, order)) or "-")
    print(n)


main()
