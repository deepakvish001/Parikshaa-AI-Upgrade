import sys
import numpy as np

MARKS = {"<|start|>": 256, "<|end|>": 257, "<|system|>": 258, "<|user|>": 259, "<|assistant|>": 260}


def chat_ids(turns, limit):
    pass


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
