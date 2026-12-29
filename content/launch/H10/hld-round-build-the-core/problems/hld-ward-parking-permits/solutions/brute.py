q = int(input())
book = []      # each permit: [request, plate, days, first day not valid]
trouble = None
for _ in range(q):
    w = input().split()
    if w[0] in ("down", "lost"):
        trouble = w[0]
        continue
    now, after, answer = int(w[1]), None, None
    if w[0] == "check":
        answer = "none"
        for i, p in enumerate(book):
            if p[1] == w[2] and now < p[3]:
                answer = f"P{i + 1}"
    elif w[0] == "cancel":
        answer = "not valid"
        for i, p in enumerate(book):
            if w[2] == f"P{i + 1}" and now < p[3]:
                answer = "cancelled"
                after = book[:i] + [p[:3] + [now]] + book[i + 1:]
    else:
        request, plate, days = w[2], w[3], int(w[4])
        for i, p in enumerate(book):
            if p[0] == request:
                answer = f"P{i + 1}" if p[1:3] == [plate, days] else "mismatch"
        if answer is None:
            for i, p in enumerate(book):
                if p[1] == plate and now < p[3]:
                    answer = f"already P{i + 1}"
        if answer is None:
            after = book + [[request, plate, days, now + days]]
            answer = f"P{len(after)}"
    if after is not None:
        if trouble != "down":
            book = after
        if trouble:
            answer = "no answer"
        trouble = None
    print(answer)
