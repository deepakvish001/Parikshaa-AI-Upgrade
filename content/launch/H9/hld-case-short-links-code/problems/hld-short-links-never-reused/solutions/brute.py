ALPHABET = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ"


def tidy(text):
    out = ""
    for c in text:
        if c in "oO":
            out += "0"
        elif c in "iIlL":
            out += "1"
        else:
            out += c.upper()
    return out


q = int(input())
x, size, width = [int(v) for v in input().split()]
log = []        # (request, code or "taken", target, end)
for _ in range(q - 1):
    words = input().split()
    now = int(words[1])
    if words[0] == "open":
        answer = "unknown"
        for _, code, target, end in log:
            if code == tidy(words[2]):
                answer = target if now < end else "gone"
        print(answer)
        continue
    earlier = [row for row in log if row[0] == words[2]]
    if earlier:
        print(earlier[0][1])
        continue
    given = [row[1] for row in log]
    if words[0] == "name":
        code = tidy(words[5])
        if code in given:
            code = "taken"
    else:
        failed, code = 0, None
        while code is None or code in given:
            if code is not None:
                failed += 1
                if failed % 3 == 0:
                    width += 1
            code = ""
            for _ in range(width):
                x = (x * 1103515245 + 12345) % 2**31
                code += ALPHABET[(x >> 16) % size]
    log.append((words[2], code, words[3], now + int(words[4])))
    print(code)
