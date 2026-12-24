import sys


def count_starts(names, typed):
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
    counts = []
    for word in typed:
        node = 0
        for ch in word:
            node = nxt[node].get(ch, -1)
            if node < 0:
                break
        counts.append(through[node] if node >= 0 else 0)  # viz: ask
    return counts


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = data[2:2 + n]
    typed = data[2 + n:]
    print("\n".join(map(str, count_starts(names, typed))))


main()
