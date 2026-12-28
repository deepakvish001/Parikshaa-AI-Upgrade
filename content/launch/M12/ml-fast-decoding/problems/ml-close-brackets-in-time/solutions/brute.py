import sys


PAIR = {")": "(", "]": "[", "}": "{"}


def open_after(text):
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in ")]}":
            if not stack or stack.pop() != PAIR[ch]:
                return -1
    return len(stack)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, V = int(data[at]), int(data[at + 1])
        text = "" if data[at + 2] == "-" else data[at + 2]
        vocab = data[at + 3:at + 3 + V]
        at += 3 + V
        chosen, counts = [], []
        done = False
        for i in range(T):
            row = [int(x) for x in data[at:at + V + 1]]
            at += V + 1
            if done:
                continue
            ok = []
            for w in range(V):
                left_open = open_after(text + vocab[w])
                if left_open >= 0 and left_open <= T - i - 1:
                    ok.append(w)
            if open_after(text) == 0:
                ok.append(V)
            best = ok[0]
            for w in ok:
                if row[w] > row[best]:
                    best = w
            chosen.append(best)
            counts.append(len(ok))
            if best == V:
                done = True
            else:
                text += vocab[best]
        print(" ".join(map(str, chosen)))
        print(" ".join(map(str, counts)))


main()
