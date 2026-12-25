for _ in range(int(input())):
    best = None
    missing = 0
    for name in input().split()[1:]:
        digits = ""
        for i in range(len(name) - 2):
            if name[i] == "T" and name[i + 1] == "K" and name[i + 2] in "0123456789":
                j = i + 2
                while j < len(name) and name[j] in "0123456789":
                    digits += name[j]
                    j += 1
                break
        if digits == "":
            missing += 1
        elif best is None or int(digits) > best:
            best = int(digits)
    print("NaN" if best is None else best, missing)
