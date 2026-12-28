import sys


def pack_bag(first, question, words, count, book, m, budget, tag, cap):
    short = []
    while len(short) < m:
        pick = -1
        for i in range(len(first)):
            if i not in short and (pick == -1 or first[i] > first[pick]):
                pick = i
        short.append(pick)
    score = {}
    for i in short:
        total = 0
        for w in question:
            best = None
            for v in words[i][:count[i]]:
                dot = 0
                for x, y in zip(w, v):
                    dot += x * y
                if best is None or dot > best:
                    best = dot
            total += best
        score[i] = total
    taken, used, per_book = [], 0, {}
    while short:
        pick = short[0]
        for i in short:
            if score[i] > score[pick]:
                pick = i
        short.remove(pick)
        cost = count[pick] + tag
        if used + cost <= budget and per_book.get(book[pick], 0) < cap:
            used += cost
            per_book[book[pick]] = per_book.get(book[pick], 0) + 1
            taken.append(pick)
    prompt = [None] * len(taken)
    left, right = 0, len(taken) - 1
    for place, i in enumerate(taken):
        if place % 2 == 0:
            prompt[left] = i
            left += 1
        else:
            prompt[right] = i
            right -= 1
    return used, prompt


def main():
    it = iter(sys.stdin.read().split())
    num = lambda: int(next(it))
    for _ in range(num()):
        n, L, d, a, m, budget, tag, cap = [num() for _ in range(8)]
        question = [[num() for _ in range(d)] for _ in range(a)]
        first, book, count, words = [], [], [], []
        for _ in range(n):
            first.append(num())
            book.append(num())
            count.append(num())
            words.append([[num() for _ in range(d)] for _ in range(L)])
        used, ids = pack_bag(first, question, words, count, book, m, budget, tag, cap)
        print(used, *ids)


main()
