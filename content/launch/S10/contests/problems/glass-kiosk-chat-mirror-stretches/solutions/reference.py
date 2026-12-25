import sys


def mirror_table():
    table = {ch: ch for ch in "ilovwx"}
    table.update({"b": "d", "d": "b", "p": "q", "q": "p"})
    return table


def count_mirror(s):
    table = mirror_table()
    flip = [table.get(ch, "#") for ch in s]
    n = len(s)
    total = 0
    for even in (0, 1):
        radius = [0] * n
        left, right = 0, -1
        for i in range(n):
            if not even and flip[i] != s[i]:
                continue
            k = 1 - even
            if i <= right:
                k = max(k, min(radius[left + right - i + even], right - i + 1))
            while i + k < n and i - k - even >= 0 and flip[i + k] == s[i - k - even]:
                k += 1
            radius[i] = k
            total += k  # viz: centre
            if i + k - 1 > right:
                left, right = i - k + 1 - even, i + k - 1
    return total


def main():
    s = sys.stdin.read().split()[0]
    print(count_mirror(s))


main()
