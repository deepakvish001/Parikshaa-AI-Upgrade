import sys


def shared_letters(bride, groom):
    nxt = [{}]
    through = [0]
    for name in bride:
        node = 0
        for ch in name:
            if ch not in nxt[node]:
                nxt[node][ch] = len(nxt)
                nxt.append({})
                through.append(0)
            node = nxt[node][ch]
            through[node] += 1
    total = 0
    for j, name in enumerate(groom):
        node, points = 0, 0
        for ch in name:
            node = nxt[node].get(ch, -1)
            if node < 0:
                break
            points += through[node]
        total += points  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(shared_letters(data[2:2 + n], data[2 + n:]))


main()
