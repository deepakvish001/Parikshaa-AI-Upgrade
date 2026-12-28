import sys
import math


def agent_loss(logits, tokens, by_agent):
    total, count = 0.0, 0
    for scores, words, agent in zip(logits, tokens, by_agent):
        for t in range(1, len(words)):
            if agent[t] == 0:
                continue
            row = scores[t - 1]
            mine = row[words[t]]
            top = max(row)
            total += (top - mine) + math.log(math.fsum(math.exp(s - top) for s in row))
            count += 1
    return total / count if count else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, V = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        tokens, by_agent, logits = [], [], []
        for _ in range(B):
            tokens.append([int(x) for x in data[at:at + T]])
            at += T
        for _ in range(B):
            by_agent.append([int(x) for x in data[at:at + T]])
            at += T
        for _ in range(B):
            talk = []
            for _ in range(T):
                talk.append([float(x) for x in data[at:at + V]])
                at += V
            logits.append(talk)
        print("%.6f" % agent_loss(logits, tokens, by_agent))


main()
