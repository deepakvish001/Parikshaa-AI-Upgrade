import sys
import re
import numpy as np

MARKS = {"<|start|>": 256, "<|end|>": 257, "<|system|>": 258, "<|user|>": 259, "<|assistant|>": 260}


def chat_ids(turns, limit):
    raw = [np.array([v for p in re.split(r"(<\|[a-z]+\|>)", text) for v in ([MARKS[p]] if p in MARKS else p.encode("utf-8"))], dtype=np.int64) for _, text in turns]
    size = [len(r) + 3 for r in raw]
    first = 1 if turns[0][0] == "system" else 0
    is_open = turns[-1][0] != "assistant"
    used = sum(size[:first]) + (2 if is_open else 0)
    start = -1
    for i in range(len(turns) - 1, first - 1, -1):
        used += size[i]
        if used > limit:
            break
        if turns[i][0] == "user":
            start = i
    if start < 0:
        return np.zeros(0, dtype=np.int64), np.zeros(0, dtype=np.int64)
    ids, mask = [], []
    for i in list(range(first)) + list(range(start, len(turns))):
        role = turns[i][0]
        ids += [[MARKS["<|start|>"], MARKS["<|" + role + "|>"]], raw[i], [MARKS["<|end|>"]]]
        mask += [[0, 0], np.full(len(raw[i]) + 1, int(role == "assistant"))]
    if is_open:
        ids.append([MARKS["<|start|>"], MARKS["<|assistant|>"]])
        mask.append([0, 0])
    return np.concatenate(ids).astype(np.int64), np.concatenate(mask).astype(np.int64)


def main():
    names = {"S": "system", "U": "user", "A": "assistant"}
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, limit = int(data[at]), int(data[at + 1])
        at += 2
        turns = []
        for _ in range(k):
            m = int(data[at + 1])
            turns.append((names[data[at]], "".join(map(chr, map(int, data[at + 2:at + 2 + m])))))
            at += 2 + m
        ids, mask = chat_ids(turns, limit)
        print(len(ids))
        if len(ids):
            print(" ".join(map(str, ids.tolist())))
            print("".join(map(str, mask.tolist())))


main()
