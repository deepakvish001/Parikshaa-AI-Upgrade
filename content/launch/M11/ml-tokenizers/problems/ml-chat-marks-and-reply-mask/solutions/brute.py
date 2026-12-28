import sys


ROLE = {"S": 258, "U": 259, "A": 260}


def strip(turns):
    ids, mask = [], []
    for role, text in turns:
        body = list(text.encode("utf-8"))
        ids += [256, ROLE[role]] + body + [257]
        mask += [0, 0] + [1 if role == "A" else 0] * (len(body) + 1)
    if turns[-1][0] != "A":
        ids += [256, 260]
        mask += [0, 0]
    return ids, mask


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, limit = int(data[at]), int(data[at + 1])
        at += 2
        turns = []
        for _ in range(k):
            m = int(data[at + 1])
            turns.append((data[at], "".join(chr(int(x)) for x in data[at + 2:at + 2 + m])))
            at += 2 + m
        head = turns[:1] if turns[0][0] == "S" else []
        answer = ([], [])
        for start in range(len(head), k):
            if turns[start][0] != "U":
                continue
            made = strip(head + turns[start:])
            if len(made[0]) <= limit:
                answer = made
                break
        print(len(answer[0]))
        if answer[0]:
            print(*answer[0])
            print("".join(map(str, answer[1])))


main()
