def standard(raw):
    dept, number = raw.split("-")
    return "%s-%04d" % (dept.replace(" ", "").upper(), int(number.replace(" ", "")))


for _ in range(int(input())):
    n, m = map(int, input().split())
    balance = {}
    for i in range(n + m):
        code = standard(input()[1:-1])
        balance[code] = balance.get(code, 0) + (1 if i < n else -1)
    out = [code + ":" + str(balance[code]) for code in sorted(balance) if balance[code] > 0]
    print(" ".join(out) if out else "NONE")
