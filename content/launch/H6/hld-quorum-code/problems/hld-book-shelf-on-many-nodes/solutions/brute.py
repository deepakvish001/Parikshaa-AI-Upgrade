q = int(input())
n, w, r = [int(x) for x in input().split()]
history = []  # one (version, book, shelf, nodes that were up) for each write
down = set()
for _ in range(q - 1):
    word = input().split()
    if word[0] == "down":
        down = down | {int(word[1])}
    elif word[0] == "up":
        down = down - {int(word[1])}
    elif word[0] == "write":
        up = [i for i in range(n) if i not in down]
        history.append((len(history) + 1, word[1], word[2], up))
        print("stored" if len(up) >= w else "failed", f"v{len(history)}", f"calls {n}")
    else:
        start = int(word[2])
        order = [i for i in list(range(start, n)) + list(range(start)) if i not in down]
        if len(order) < r:
            print("no quorum", f"calls {n}")
            continue
        chosen = order[:r]
        calls = (chosen[-1] - start) % n + 1
        version, shelf = 0, "-"
        for v, book, where, up in reversed(history):
            if book == word[1] and any(i in up for i in chosen):
                version, shelf = v, where
                break
        print(shelf, f"v{version}", f"calls {calls}")
