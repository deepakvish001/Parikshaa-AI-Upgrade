import sys


def talk_row(turns, default, open_answer):
    blocks = []
    if len(turns) == 0 or turns[0][0] != "system":
        blocks.append(["system", list(default)])
    for role, ids in turns:
        if blocks and blocks[-1][0] == role:
            blocks[-1][1].extend(ids)
        else:
            blocks.append([role, list(ids)])
    number = {"system": 1, "customer": 2, "agent": 3}
    row = [0]
    for role, ids in blocks:
        row.append(number[role])
        for x in ids:
            row.append(x)
        row.append(4)
    if open_answer:
        if blocks[-1][0] == "agent":
            row.pop()
        else:
            row.append(3)
    return row


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, open_answer, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        default = [int(x) for x in data[at:at + k]]
        at += k
        turns = []
        for _ in range(m):
            role, k = data[at], int(data[at + 1])
            at += 2
            turns.append((role, [int(x) for x in data[at:at + k]]))
            at += k
        print(" ".join(str(x) for x in talk_row(turns, default, open_answer)))


main()
