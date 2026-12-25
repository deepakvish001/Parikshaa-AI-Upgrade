import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[1]
    at = 2
    cards = []
    for minute in range(1, q + 1):
        if data[at] == 1:
            cards.append((data[at + 1], frozenset(data[at + 2:at + 5])))
            at += 5
            continue
        k = data[at + 1]
        wish = frozenset(data[at + 2:at + 2 + k])
        at += 2 + k
        answer = 0
        made = {frozenset()}
        for end, card in sorted(cards, key=lambda c: -c[0]):
            if end < minute:
                break
            if card not in made:
                made |= {pattern ^ card for pattern in made}
            if wish in made:
                answer = end
                break
        print(answer)


main()
