import sys


def main():
    data = iter(sys.stdin.read().split())
    k, q = int(next(data)), int(next(data))
    lists = []
    for _ in range(k):
        m = int(next(data))
        lists.append([int(next(data)) for _ in range(m)])
    turn = 0
    for _ in range(q):
        if next(data) == "mute":
            s = int(next(data)) - 1
            print(len(lists[s]))
            lists[s] = []
            continue
        story = -1
        for step in range(k):
            i = (turn + step) % k
            if lists[i]:
                story = lists[i].pop(0)
                turn = (i + 1) % k
                break
        print(story)


main()
