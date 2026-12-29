after, last, turn = {}, None, None
for _ in range(int(input())):
    word = input().split()
    if word[0] == "car":
        print("wait" if turn is None else turn)
        turn = after.get(turn)
    elif word[0] == "open" and word[1] not in after:
        name = word[1]
        if last is None:
            after[name] = turn = name
        else:
            after[name] = after[last]
            after[last] = name
        last = name
    elif word[0] == "close" and word[1] in after:
        name = word[1]
        if len(after) == 1:
            after, last, turn = {}, None, None
            continue
        before = next(b for b in after if after[b] == name)
        after[before] = after[name]
        if turn == name:
            turn = after[name]
        if last == name:
            last = before
        del after[name]
