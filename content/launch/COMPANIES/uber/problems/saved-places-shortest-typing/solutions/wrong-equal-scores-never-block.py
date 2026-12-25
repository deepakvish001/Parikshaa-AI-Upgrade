import sys


def letters_needed(k, names, score):
    # names[i] and score[i] describe place i. Return one number per place.
    order = sorted(range(len(names)), key=lambda i: (-score[i], names[i]))
    child = [{}]
    count = [0]
    answer = [-1] * len(names)
    done = 0
    for at, i in enumerate(order):
        while score[order[done]] > score[i]:
            node = 0
            count[0] += 1
            for letter in names[order[done]]:
                node = child[node][letter]
                count[node] += 1
            done += 1
        node = 0
        best = -1
        if count[0] < k:
            best = 0
        for depth, letter in enumerate(names[i], 1):
            nxt = child[node].get(letter)
            if nxt is None:
                nxt = len(child)
                child[node][letter] = nxt
                child.append({})
                count.append(0)
            node = nxt
            if best < 0 and count[node] < k:
                best = depth
        answer[i] = best  # viz: done
    return answer


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    names = [data[2 + 2 * i] for i in range(n)]
    score = [int(data[3 + 2 * i]) for i in range(n)]
    print(*letters_needed(k, names, score))


main()
