import sys

MAX_CARD = 10**6
cnt = [0] * (MAX_CARD + 1)


def count_repeated(cards):
    # A card number joins the answer at the moment its box reaches 2, so it is counted once.
    repeated = 0
    for card in cards:
        cnt[card] += 1
        if cnt[card] == 2:
            repeated += 1  # viz: repeat
    for card in cards:
        cnt[card] = 0  # reset only the boxes this test touched
    return repeated


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        cards = [int(x) for x in data[pos:pos + n]]
        pos += n
        answer = count_repeated(cards)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
