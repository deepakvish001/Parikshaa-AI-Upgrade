import sys


def count_smudged(names, texts):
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
    for text in texts:
        total, node = 0, 0
        for i, ch in enumerate(text):
            for other, child in nxt[node].items():
                if other == ch:
                    continue
                for later in text[i + 1:]:
                    child = nxt[child].get(later, -1)
                    if child < 0:
                        break
                if child >= 0:
                    total += through[child]
            node = nxt[node].get(ch, -1)
            if node < 0:
                break
        if node >= 0:
            total += through[node]
        counts.append(total)  # viz: ask
    return counts


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print("\n".join(map(str, count_smudged(data[2:2 + n], data[2 + n:]))))


main()
