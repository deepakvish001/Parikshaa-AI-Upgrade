import sys


def letters_needed(names, tickets):
    order = sorted(range(len(names)), key=lambda i: (-tickets[i], names[i]))
    nxt = [{}]
    owner = [order[0]]
    for i in order:
        node = 0
        for ch in names[i]:
            if ch not in nxt[node]:
                nxt[node][ch] = len(nxt)
                nxt.append({})
                owner.append(i)
            node = nxt[node][ch]
    answer = []
    for i, name in enumerate(names):
        node, typed = nxt[0][name[0]], 1
        while owner[node] != i and typed < len(name):
            node = nxt[node][name[typed]]
            typed += 1
        answer.append(typed if owner[node] == i else -1)  # viz: show
    return answer


def main():
    data = sys.stdin.read().split()
    print(*letters_needed(data[1::2], [int(x) for x in data[2::2]]))


main()
