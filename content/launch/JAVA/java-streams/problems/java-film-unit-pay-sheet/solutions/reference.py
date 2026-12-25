import sys


def main():
    words = sys.stdin.read().split()[1:]
    cards = {}
    for name, scene, pay in zip(words[0::3], words[1::3], words[2::3]):
        card = cards.get(name)
        if card is None:
            cards[name] = [scene, scene, 1, int(pay)]
        else:
            card[1] = scene
            card[2] += 1
            card[3] += int(pay)
    for name in sorted(cards):
        print(name, *cards[name])


main()
