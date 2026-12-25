def main():
    n, q = map(int, input().split())
    raw = bytes.fromhex(input())
    for _ in range(q):
        order, p, k = input().split()
        p, k = int(p), int(k)
        total = 0
        for i in range(k):
            four = raw[p + 4 * i:p + 4 * i + 4]
            total += int.from_bytes(four, "big" if order == "B" else "little")
        print(total)


main()
