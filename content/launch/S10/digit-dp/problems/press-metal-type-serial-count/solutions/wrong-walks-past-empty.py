import sys


def count_settable(n, stock):
    # n is N as a string, stock has 10 values. Return the count modulo 1000000007.
    mod = 1000000007
    length = len(n)
    choose = [[1]]
    for i in range(1, length + 1):
        row = choose[-1]
        choose.append([1] + [(row[j - 1] + row[j]) % mod for j in range(1, i)] + [1])

    def ways(places, left):
        f = [1] + [0] * places
        for cap in left:
            if cap == 0:
                continue
            for have in range(places, 0, -1):
                row = choose[have]
                total = f[have]
                for j in range(1, min(cap, have) + 1):
                    total += f[have - j] * row[j]
                f[have] = total % mod
        return f

    left = list(stock)
    answer = 0
    for first in range(1, 10):
        if left[first] == 0:
            continue
        left[first] -= 1
        f = ways(length - 1, left)
        answer += sum(f[: length - 1])
        left[first] += 1
    alive = True
    for i in range(length):
        here = int(n[i])
        for d in range(1 if i == 0 else 0, here):
            if left[d] > 0:
                left[d] -= 1
                answer += ways(length - 1 - i, left)[length - 1 - i]
                left[d] += 1
        answer %= mod  # viz: place
        if left[here] == 0:
            alive = False
            left[here] += 1
        left[here] -= 1
    if alive:
        answer += 1
    return answer % mod


def main():
    data = sys.stdin.read().split()
    print(count_settable(data[0], [int(v) for v in data[1:11]]))


main()
