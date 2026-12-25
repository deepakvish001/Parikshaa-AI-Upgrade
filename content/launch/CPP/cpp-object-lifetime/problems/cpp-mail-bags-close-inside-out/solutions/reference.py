def main():
    q = int(input())
    stack = []

    def opening(name, safe):
        print("+", name, len(stack))
        stack.append([name, 0, 0, safe])

    def closing():
        name, letters, grams, safe = stack.pop()
        print("-", name, letters, grams, len(stack))
        if stack:
            stack[-1][1] += letters
            stack[-1][2] += grams

    opening("office", False)
    skip = 0
    for _ in range(q):
        p = input().split()
        if skip:
            if p[0] in ("open", "safe"):
                skip += 1
            elif p[0] == "close":
                skip -= 1
            continue
        if p[0] in ("open", "safe"):
            opening(p[1], p[0] == "safe")
        elif p[0] == "put":
            stack[-1][1] += 1
            stack[-1][2] += int(p[1])
        elif p[0] == "close":
            closing()
        else:
            if not any(b[3] for b in stack):
                break
            inside = 0
            while not stack[-1][3]:
                closing()
                inside += 1
            closing()
            skip = inside + 1
    while stack:
        closing()


main()
