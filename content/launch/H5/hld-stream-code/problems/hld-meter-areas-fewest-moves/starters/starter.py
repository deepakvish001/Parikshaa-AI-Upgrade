def share(old, workers):
    # TODO: a balanced list with the fewest moves
    return list(old)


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
