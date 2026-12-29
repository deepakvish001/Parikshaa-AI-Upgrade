def places(pin, size):
    return {pin % size, pin // 7 % size, pin % 1000 * 13 % size}


q = int(input())
size, life, limit = map(int, input().split())
told, offices, marks = [], {}, []
for _ in range(q - 1):
    w = input().split()
    if w[0] == "have":
        told.append(int(w[1]))
        offices[int(w[1])] = w[2]
        continue
    now, pin = int(w[1]), int(w[2])
    if w[0] == "open":
        told.append(pin)
        offices[pin] = w[3]
        marks = [m for m in marks if m[1] != pin]
    elif w[0] == "close":
        del offices[pin]
    else:
        marks = [m for m in marks if now - m[0] < life]
        lit = set().union(*[places(p, size) for p in told])
        if not places(pin, size) <= lit or any(m[1] == pin for m in marks):
            print(pin, "unknown", 0)
        elif pin in offices:
            print(pin, offices[pin], 1)
        else:
            marks = (marks + [(now, pin)])[-limit:]
            print(pin, "unknown", 1)
