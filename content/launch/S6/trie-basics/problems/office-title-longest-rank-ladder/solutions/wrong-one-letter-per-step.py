import sys


def longest_ladder(titles):
    nxt = [{}]
    end = [0]
    for title in titles:
        node = 0
        for ch in title:
            if ch not in nxt[node]:
                nxt[node][ch] = len(nxt)
                nxt.append({})
                end.append(0)
            node = nxt[node][ch]
        end[node] = 1
    best, last = 0, ""
    for i, title in enumerate(titles):
        node, rungs = 0, 0
        for ch in title:
            node = nxt[node][ch]
            rungs = rungs + 1 if end[node] else 0
        if rungs > best or (rungs == best and title < last):  # viz: check
            best, last = rungs, title
    return best, last


def main():
    print(*longest_ladder(sys.stdin.read().split()[1:]))


main()
