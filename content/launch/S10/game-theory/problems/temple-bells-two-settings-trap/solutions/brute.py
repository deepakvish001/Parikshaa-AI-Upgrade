import sys
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    a, b = data[1::2], data[2::2]
    count, first = 0, None
    for letters in product("AB", repeat=n):
        total = 0
        for i in range(n):
            total ^= a[i] if letters[i] == "A" else b[i]
        if total == 0:
            count += 1
            if first is None:
                first = "".join(letters)
    if count == 0:
        print(-1)
    else:
        print(count % 1000000007)
        print(first)


main()
