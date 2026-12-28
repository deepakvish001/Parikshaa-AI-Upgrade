def main():
    t = int(input())
    for _ in range(t):
        k, g = map(int, input().split())
        everyone = []
        for _ in range(g):
            if int(input()) > 0:
                rolls = input().split()
                luck = input().split()
                everyone += list(zip(rolls, luck))
            board = []
            for slot in range(min(k, len(everyone))):
                for place in range(len(everyone) - 1, -1, -1):
                    roll, u = everyone[place]
                    lands = place if place < k else int(float(u) * (place + 1))
                    if lands == slot:
                        board.append(roll)
                        break
            if not everyone:
                share = 0.0
            else:
                share = min(1.0, k / len(everyone))
            print(" ".join(["%.6f" % share] + board))


main()
