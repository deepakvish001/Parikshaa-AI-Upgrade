def find_fall(beats, i, newest, end):
    """From a room that is not down: (its fall, the next beat's place), or (None, newest) if it stands at `end`."""
    while True:
        at = beats[i][0] if i < len(beats) else end
        if at >= newest + down:
            return newest + down, i
        if i == len(beats):
            return None, newest
        newest = max(newest, beats[i][1])
        i += 1


def find_return(beats, i, fall):
    """From a fall: (the newest beat, the next beat's place) once the room is back, or None."""
    heard = []
    for j in range(i, len(beats)):
        at, sent = beats[j]
        if sent > fall and sent not in heard:
            heard.append(sent)
        if len(heard) >= back and at - max(heard) < suspect:
            return max(heard), j + 1
    return None


def answer(beats, now):
    newest, i = 0, 0
    while True:
        fall, rest = find_fall(beats, i, newest, now)
        if fall is None:
            return "suspected" if now - rest >= suspect else "up"
        found = find_return(beats, rest, fall)
        if found is None:
            return "down"
        newest, i = found


q = int(input())
suspect, down, back = [int(x) for x in input().split()]
log = {room: [] for room in input().split()}
for _ in range(q - 2):
    w = input().split()
    if w[0] == "beat":
        log[w[2]].append((int(w[1]), int(w[3])))
    else:
        print(w[2], answer(log[w[2]], int(w[1])))
