import sys


def pipe_pieces(kinds, ways):
    nxt = [{}]
    used = [0]
    pieces = 0
    totals = []
    for kind, way in zip(kinds, ways):
        node = 0
        for ch in way:
            if ch not in nxt[node]:
                nxt[node][ch] = len(nxt)
                nxt.append({})
                used.append(0)
            node = nxt[node][ch]
            if kind == "+":
                used[node] += 1
                if used[node] == 1:
                    pieces += 1
            else:
                used[node] -= 1
                if used[node] == 0:
                    pieces -= 1
        totals.append(pieces)  # viz: change
    return totals


def main():
    data = sys.stdin.read().split()
    print("\n".join(map(str, pipe_pieces(data[1::2], data[2::2]))))


main()
