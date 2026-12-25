import sys


def tag_lengths(names):
    nxt = [{}]
    through = [0]
    for name in names:
        node = 0
        for ch in name:
            if ch not in nxt[node]:
                nxt[node][ch] = len(nxt)
                nxt.append({})
                through.append(0)
            node = nxt[node][ch]
            through[node] += 1
    lengths = []
    for name in names:
        node, depth = 0, 0
        for ch in name:
            node = nxt[node][ch]
            depth += 1
            if through[node] == 1:
                break
        lengths.append(depth if through[node] == 1 else depth + 1)  # viz: tag
    return lengths


def main():
    names = sys.stdin.read().split()[1:]
    print(*tag_lengths(names))


main()
