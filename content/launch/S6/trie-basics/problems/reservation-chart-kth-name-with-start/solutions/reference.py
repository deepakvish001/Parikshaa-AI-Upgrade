import sys


def chart_names(kinds, words, ks):
    nxt = [{}]
    below = [0]
    here = [0]
    found = []
    for i, (kind, word, k) in enumerate(zip(kinds, words, ks)):
        node = 0
        if kind == "add":
            for ch in word:
                if ch not in nxt[node]:
                    nxt[node][ch] = len(nxt)
                    nxt.append({})
                    below.append(0)
                    here.append(0)
                node = nxt[node][ch]
                below[node] += 1
            here[node] += 1
            continue
        for ch in word:
            node = nxt[node].get(ch, -1)
            if node < 0:
                break
        name = "-"
        if node >= 0 and k <= below[node]:
            name = word
            while k > here[node]:
                k -= here[node]
                for ch in sorted(nxt[node]):
                    child = nxt[node][ch]
                    if k <= below[child]:
                        break
                    k -= below[child]
                name += ch
                node = child
        found.append(name)  # viz: ask
    return found


def main():
    data = sys.stdin.read().split()
    kinds, words, ks = [], [], []
    at = 1
    for _ in range(int(data[0])):
        kinds.append(data[at])
        words.append(data[at + 1])
        ks.append(int(data[at + 2]) if data[at] == "ask" else 0)
        at += 3 if data[at] == "ask" else 2
    print("\n".join(chart_names(kinds, words, ks)))


main()
