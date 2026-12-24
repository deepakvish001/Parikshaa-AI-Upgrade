import sys


def main():
    data = sys.stdin.read().split()
    capacity, life, q = int(data[0]), int(data[1]), int(data[2])
    saved = []
    at = 3
    for _ in range(q):
        op, t = data[at], int(data[at + 1])
        at += 2
        fresh = []
        for entry in saved:
            if entry[2] > t:
                fresh.append(entry)
        saved = fresh
        if op == "C":
            print(len(saved))
            continue
        match = data[at]
        at += 1
        found = -1
        for i in range(len(saved)):
            if saved[i][0] == match:
                found = i
                break
        if op == "R":
            if found < 0:
                print(-1)
            else:
                entry = saved.pop(found)
                saved.append(entry)
                print(entry[1])
            continue
        score = data[at]
        at += 1
        if found >= 0:
            saved.pop(found)
        elif len(saved) == capacity:
            saved.pop(0)
        saved.append((match, score, t + life))


main()
