import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        pile = []
        for _ in range(n):
            pile.append((int(data[pos + 1]), int(data[pos + 2]), data[pos]))
            pos += 3
        out = []
        while pile:
            best = 0
            for i in range(1, len(pile)):
                beat, grams = pile[i][0], pile[i][1]
                if beat < pile[best][0] or (beat == pile[best][0] and grams > pile[best][1]):
                    best = i
            out.append(pile.pop(best)[2])
        print(" ".join(out))


main()
