def money(value, plus):
    sign = "-" if value < 0 else "+" if plus else ""
    value = abs(value)
    digits = str(value // 100)
    groups = []
    while len(digits) > 3:
        groups.insert(0, digits[-3:])
        digits = digits[:-3]
    groups.insert(0, digits)
    rest = str(value % 100)
    if len(rest) == 1:
        rest = "0" + rest
    return sign + ",".join(groups) + "." + rest


n = int(input())
total = 0
for word in input().split():
    total += int(word)
    print(money(int(word), True), money(total, False))
