import sys


def main():
    data = iter(sys.stdin.read().split())
    waiting = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "R":
            song = int(next(data))
            waiting.append(song)
            print(waiting.count(song))
            continue
        if not waiting:
            print(-1)
            continue
        amount = {}
        for song in waiting:
            amount[song] = amount.get(song, 0) + 1
        most = max(amount.values())
        for i in range(len(waiting) - 1, -1, -1):
            if amount[waiting[i]] == most:
                print(waiting.pop(i))
                break


main()
