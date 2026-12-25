import sys


MOD = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    p = data[2 : 2 + n]
    boxes = [data[2 + n : 2 + n + m], data[2 + n + m : 2 + n + 2 * m]]
    size = 2 * n
    table = []
    for matched in range(n):
        for box in range(2):
            share = pow(sum(boxes[box]), MOD - 2, MOD)
            row = [0] * (size + 1)
            row[2 * matched + box] = 1
            row[size] = 1
            for colour in range(1, m + 1):
                text = p[:matched] + [colour]
                now = len(text)
                while text[len(text) - now :] != p[:now]:
                    now -= 1
                if now < n:
                    row[2 * now + 1 - box] -= boxes[box][colour - 1] * share
            table.append([x % MOD for x in row])
    for col in range(size):
        at = col
        while table[at][col] == 0:
            at += 1
        table[col], table[at] = table[at], table[col]
        inv = pow(table[col][col], MOD - 2, MOD)
        table[col] = [x * inv % MOD for x in table[col]]
        for r in range(size):
            if r != col and table[r][col]:
                f = table[r][col]
                table[r] = [(x - f * y) % MOD for x, y in zip(table[r], table[col])]
    print(table[0][size])


main()
