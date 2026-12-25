def main():
    data = list(map(int, open(0).read().split()))
    n, s = data[0], data[1]
    a = data[2:2 + n]
    count = 0
    for mask in range(1 << n):
        if mask & (mask >> 1):
            continue
        if sum(a[i] for i in range(n) if mask >> i & 1) >= s:
            count += 1
    print(count)


main()
