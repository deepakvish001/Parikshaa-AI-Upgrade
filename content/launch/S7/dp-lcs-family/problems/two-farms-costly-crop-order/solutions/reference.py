import sys


def best_shared(price, a, b):
    prev = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        value = price[ord(a[i - 1]) - 97]
        for j in range(1, len(b) + 1):
            top = prev[j] if prev[j] > cur[j - 1] else cur[j - 1]
            if a[i - 1] == b[j - 1] and prev[j - 1] + value > top:
                top = prev[j - 1] + value
            cur[j] = top  # viz: cell
        prev = cur
    return prev[len(b)]


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[:26]]
    print(best_shared(price, data[26], data[27]))


main()
