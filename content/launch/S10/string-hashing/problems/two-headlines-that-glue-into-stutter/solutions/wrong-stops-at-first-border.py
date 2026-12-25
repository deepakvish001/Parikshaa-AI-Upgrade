import sys


M = (1 << 61) - 1


def count_stutters(words):
    top = max(len(w) for w in words)
    power = [1] * (top + 1)
    for i in range(top):
        power[i + 1] = power[i] * 131542391 % M
    prefixes, seen = [], {}
    for w in words:
        p = [0]
        for ch in w:
            p.append((p[-1] * 131542391 + ord(ch)) % M)
        prefixes.append(p)
        seen[p[-1]] = seen.get(p[-1], 0) + 1
    total = sum(c * (c - 1) // 2 for c in seen.values())
    for p in prefixes:
        n = len(p) - 1
        for k in range(1, (n - 1) // 2 + 1):
            if p[k] == (p[n] - p[n - k] * power[k]) % M:  # viz: ends
                middle = (p[n - k] - p[k] * power[n - 2 * k]) % M
                total += seen.get(middle, 0)  # viz: look
                if middle in seen:
                    break
    return total


def main():
    print(count_stutters(sys.stdin.read().split()[1:]))


main()
