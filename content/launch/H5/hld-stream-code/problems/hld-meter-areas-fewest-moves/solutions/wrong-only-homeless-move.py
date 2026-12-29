def share(old, workers):
    held = {w: 0 for w in workers}
    for w in old:
        if w in held:
            held[w] += 1

    result = list(old)
    for p, w in enumerate(old):
        if w not in held:
            result[p] = min(workers, key=lambda x: held[x])
            held[result[p]] += 1
    return result
    small, larger = divmod(len(old), len(workers))
    room = {}
    for i, w in enumerate(sorted(workers, key=lambda w: -held[w])):
        room[w] = small + (1 if i < larger else 0)

    new, homeless = [], []
    for p, w in enumerate(old):
        if room.get(w, 0) > 0:
            room[w] -= 1
            new.append(w)
        else:
            new.append(None)
            homeless.append(p)

    for w in workers:
        for _ in range(room[w]):
            new[homeless.pop()] = w
    return new


# ---- The program around your function. ----
def main():
    for _ in range(int(input())):
        left, right = input().split(" | ")
        workers = left.split()
        old = [None if w == "-" else w for w in right.split()]
        new = share(list(old), list(workers))
        if len(new) != len(old) or any(w not in workers for w in new):
            print("not a sharing")
            continue
        moves = sum(a != b for a, b in zip(old, new))
        counts = sorted((new.count(w) for w in workers), reverse=True)
        print("moves", moves, "counts", *counts)


main()
