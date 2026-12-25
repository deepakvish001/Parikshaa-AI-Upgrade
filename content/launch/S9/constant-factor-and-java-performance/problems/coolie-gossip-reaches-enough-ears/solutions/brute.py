import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    chats = [(int(data[3 + 2 * j]), int(data[4 + 2 * j])) for j in range(m)]
    out = []
    for news in range(1, n + 1):
        know = {news}
        when = 0 if k == 1 else -1
        for j, (a, b) in enumerate(chats, 1):
            if when != -1:
                break
            if a in know or b in know:
                know.add(a)
                know.add(b)
                if len(know) >= k:
                    when = j
        out.append(when)
    print(*out)


main()
