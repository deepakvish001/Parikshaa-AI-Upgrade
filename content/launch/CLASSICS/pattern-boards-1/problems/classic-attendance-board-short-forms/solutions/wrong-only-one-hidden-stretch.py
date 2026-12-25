def main():
    word = input().strip()
    n = len(word)
    rows = [([0] * n, word)]
    for i in range(n):
        for j in range(i + 1, n + 1):
            hidden = [0] * i + [1] * (j - i) + [0] * (n - j)
            rows.append((hidden, word[:i] + str(j - i) + word[j:]))
    rows.sort()
    for _, form in rows:
        print(form)


main()
