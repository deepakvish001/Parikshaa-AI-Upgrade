history, readers, number = [], {}, 0


def seen(upto, player):
    """The player's last version among the saves up to a number."""
    best = None
    for save, who, score in history:
        if save <= upto and who == player:
            best = (save, score)
    return best


for _ in range(int(input())):
    words = input().split()
    if words[0] == "save":
        number += 1
        for w in words[1:]:
            who, score = w.split("=")
            history.append((number, who, int(score)))
    elif words[0] == "open":
        readers[words[1]] = number
    elif words[0] == "close":
        del readers[words[1]]
    elif words[0] == "read":
        version = seen(readers[words[1]], words[2])
        print("none" if version is None else version[1])
    else:
        views = set(readers.values()) | {number}
        needed = {seen(view, words[1]) for view in views} - {None}
        print(words[1], " ".join(f"{a}:{b}" for a, b in sorted(needed)) or "-")
