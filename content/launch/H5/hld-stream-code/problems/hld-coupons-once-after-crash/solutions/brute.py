def balances(messages):
    """All balances and the number of refusals after these messages, each counted once."""
    seen, have, refused = set(), {}, 0
    for desk, number, kind, *who, n in messages:
        if (desk, number) in seen:
            continue
        seen.add((desk, number))
        n = int(n)
        if kind == "add":
            have[who[0]] = have.get(who[0], 0) + n
        elif have.get(who[0], 0) < n:
            refused += 1
        else:
            have[who[0]] -= n
            have[who[1]] = have.get(who[1], 0) + n
    return have, refused


messages, done = [], 0
for _ in range(int(input())):
    w = input().split()
    if w[0] == "msg":
        messages.append(w[1:])
    elif w[0] == "work":
        done = len(messages)
    else:
        have, refused = balances(messages[:done])
        print(*[f"{s} {have[s]}" for s in sorted(have) if have[s]], "refused", refused)
