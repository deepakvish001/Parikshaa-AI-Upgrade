q = int(input())
r = int(input())
replies = {}


def newest(rows):
    best = rows[0]
    for row in rows:
        if row[1] > best[1]:
            best = row
    return best


for _ in range(q - 1):
    word = input().split()
    rid = word[1]
    if word[0] == "start":
        replies[rid] = []
    elif word[0] == "close":
        if len(replies[rid]) < r:
            print(rid, "failed")
    else:
        rows = replies[rid]
        rows.append([int(x) for x in word[2:]])
        k = len(rows)
        if k < r:
            continue
        _, version, price = newest(rows)
        if k == r:
            print(rid, "answer", price, f"v{version}")
        for node in range(1, 21):
            for place, row in enumerate(rows):
                if row[0] != node:
                    continue
                # Replies before the last one were brought up to the newest of their time.
                brought = newest(rows[:-1])[1] if k > r and place < k - 1 else row[1]
                if brought < version:
                    print(rid, "mend", node, "to", price, f"v{version}")
