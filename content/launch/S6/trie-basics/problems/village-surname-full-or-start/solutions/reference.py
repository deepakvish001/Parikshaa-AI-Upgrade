import sys


def answer_register(kinds, words):
    nxt = [{}]
    end = [False]
    answers = []
    for i, (kind, s) in enumerate(zip(kinds, words)):
        node = 0
        for ch in s:
            if ch not in nxt[node]:
                if kind == "ask":
                    node = -1
                    break
                nxt[node][ch] = len(nxt)
                nxt.append({})
                end.append(False)
            node = nxt[node][ch]
        if kind == "add":
            end[node] = True
        else:
            answers.append("NONE" if node < 0 else "FULL" if end[node] else "START")  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    print("\n".join(answer_register(data[1::2], data[2::2])))


main()
