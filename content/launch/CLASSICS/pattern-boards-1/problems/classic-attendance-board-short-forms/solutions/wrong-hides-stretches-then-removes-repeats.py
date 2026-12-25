def main():
    word = input().strip()
    n = len(word)
    forms = []

    def go(i, parts):
        if i == n:
            form, run = "", 0
            for part in parts:
                if isinstance(part, int):
                    run += part
                else:
                    form += (str(run) if run else "") + part
                    run = 0
            form += str(run) if run else ""
            if form not in forms:
                forms.append(form)
            return
        go(i + 1, parts + [word[i]])
        for length in range(1, n - i + 1):
            go(i + length, parts + [length])

    go(0, [])
    print("\n".join(forms))


main()
