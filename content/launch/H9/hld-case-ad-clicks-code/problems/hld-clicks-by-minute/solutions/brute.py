q = int(input())
wait, keep = map(int, input().split())
taken, spans, sent = [], [], []


def fake(phone, at):
    return any(p == phone and a <= at <= b for p, a, b in spans)


def count(ad, minute):
    return sum(1 for _, p, a, at in taken if a == ad and at // 60 == minute and not fake(p, at))


def last_sent(ad, minute):
    for m, a, c in reversed(sent):
        if (m, a) == (minute, ad):
            return c
    return 0


for _ in range(q - 1):
    w = input().split()
    if w[0] == "click":
        now, at = int(w[1]), int(w[5])
        good = now - at <= keep and not fake(w[3], at) and all(t[0] != w[2] for t in taken)
        if good:
            taken.append((w[2], w[3], w[4], at))
        print("counted" if good else "skipped")
    elif w[0] == "fraud":
        spans.append((w[1], int(w[2]), int(w[3])))
    elif w[0] == "live":
        print(count(w[1], int(w[2])))
    elif w[0] == "close":
        now, new = int(w[1]), []
        for m, a in sorted({(t[3] // 60, t[2]) for t in taken}):
            if (m + 1) * 60 + wait <= now:
                c = count(a, m)
                if c != last_sent(a, m):
                    new.append((m, a, c))
        sent += new
        print("sent", " ".join(f"{m}/{a}={c}" for m, a, c in new) or "nothing")
    else:
        latest = {}
        for m, a, c in sent:
            if a == w[1] and int(w[2]) <= m <= int(w[3]):
                latest[m] = c
        print(sum(latest.values()))
