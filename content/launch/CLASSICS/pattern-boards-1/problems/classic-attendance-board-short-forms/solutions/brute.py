def main():
    word = input().strip()
    n = len(word)
    rows = []
    for mask in range(1 << n):
        hidden = [(mask >> i) & 1 for i in range(n)]
        form = ""
        i = 0
        while i < n:
            if not hidden[i]:
                form += word[i]
                i += 1
                continue
            j = i
            while j < n and hidden[j]:
                j += 1
            form += str(j - i)
            i = j
        rows.append((hidden, form))
    rows.sort()
    for _, form in rows:
        print(form)


main()
