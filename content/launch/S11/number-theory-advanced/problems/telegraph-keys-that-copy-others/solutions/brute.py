import sys


def main():
    data = sys.stdin.read().split()
    p, n = int(data[0]), int(data[1])
    keys = [int(x) for x in data[2:2 + n]]
    total = 0
    for i in range(n):
        seen = set()
        code = 1 % p
        while code not in seen:
            seen.add(code)
            code = code * keys[i] % p
        for j in range(n):
            if i != j and keys[j] in seen:
                total += 1
    print(total)


main()
