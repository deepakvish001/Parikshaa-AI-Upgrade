import sys


def close_calls(signs):
    count = {}
    for s in signs:
        count[s] = count.get(s, 0) + 1
    total = 0
    groups = {}
    for s, c in ((x, 1) for x in signs):
        for i in range(len(s)):
            key = s[:i] + "*" + s[i + 1:]
            size = groups.get(key, 0)
            total += size * c
            groups[key] = size + c
    for s, c in count.items():
        found = 0
        for i in range(len(s)):
            if i + 1 < len(s) and s[i] < s[i + 1]:
                found += count.get(s[:i] + s[i + 1] + s[i] + s[i + 2:], 0)
            if i == 0 or s[i] != s[i - 1]:
                found += count.get(s[:i] + s[i + 1:], 0)
        total += c * found  # viz: sign
    return total


def main():
    data = sys.stdin.read().split()
    print(close_calls(data[1:]))


main()
