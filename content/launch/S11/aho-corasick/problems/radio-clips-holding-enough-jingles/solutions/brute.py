import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    show, jingles = data[3], data[4:]
    total = 0
    for l in range(n):
        best = [0] * (n + 1)
        for end in range(l + 1, n + 1):
            now = best[end - 1]
            for word in jingles:
                start = end - len(word)
                if start >= l and show[start:end] == word:
                    now = max(now, (best[start] if start > l else 0) + 1)
            best[end] = now
            if now >= k:
                total += 1
    print(total)


main()
