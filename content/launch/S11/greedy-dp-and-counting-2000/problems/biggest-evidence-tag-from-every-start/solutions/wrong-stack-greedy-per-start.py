import sys


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    mod = 1000000007
    total = 0
    for i in range(n - k + 1):
        drop = n - i - k
        stack = []
        for c in s[i:]:
            while drop and stack and stack[-1] < c:
                stack.pop()
                drop -= 1
            stack.append(c)
        value = 0
        for c in stack[:k]:
            value = (value * 10 + int(c)) % mod
        total += value
    print(total % mod)


main()
