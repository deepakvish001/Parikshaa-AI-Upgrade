import sys


def contact_search(ops):
    # ops: list of (kind, word). Return the suggestions of the F events.
    calls, best, answers = {}, {}, []
    for kind, word in ops:
        if kind == "C":
            calls[word] = calls.get(word, 0) + 1
            rank = (-calls[word], word)
            for i in range(1, len(word) + 1):
                prefix = word[:i]
                if prefix not in best or rank[0] < best[prefix][0] or best[prefix][1] == word:
                    best[prefix] = rank
        else:
            answers.append(best[word][1] if word in best else "-")
        seen = len(calls)  # viz: event
    return answers


def main():
    data = sys.stdin.read().split()
    ops = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(int(data[0]))]
    print(*contact_search(ops))


main()
