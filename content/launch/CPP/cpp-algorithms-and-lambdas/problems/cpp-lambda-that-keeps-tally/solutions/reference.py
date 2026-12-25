import sys


def main():
    words = sys.stdin.read().split()
    q, bonus = int(words[0]), int(words[1])
    total = 0
    slots = {s: [bonus, 0] for s in "123"}
    at = 2
    for _ in range(q):
        op = words[at]
        if op == "H":
            card = slots[words[at + 1]]
            runs = int(words[at + 2])
            total += runs + (card[0] if runs in (4, 6) else 0)
            card[1] += 1
            print(total, card[1])
            at += 3
            continue
        if op == "E":
            total += int(words[at + 1])
        elif op == "B":
            bonus = int(words[at + 1])
        elif op == "N":
            slots[words[at + 1]] = [bonus, 0]
        else:
            slots[words[at + 2]] = list(slots[words[at + 1]])
            at += 1
        at += 2
        print(total)


main()
