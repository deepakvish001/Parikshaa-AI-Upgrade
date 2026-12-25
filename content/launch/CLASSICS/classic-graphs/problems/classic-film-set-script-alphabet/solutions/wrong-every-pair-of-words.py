import sys
import heapq


def script_order(words):
    # Return the letters in the order of the language, or "-1".
    letters = set()
    for word in words:
        letters.update(word)
    after = {c: set() for c in sorted(letters)}
    waiting = {c: 0 for c in sorted(letters)}
    for a, b in ((words[i], words[j]) for i in range(len(words)) for j in range(i + 1, len(words))):
        for x, y in zip(a, b):
            if x != y:
                if y not in after[x]:
                    after[x].add(y)  # viz: rule
                    waiting[y] += 1
                break
        else:
            if len(a) > len(b):
                return "-1"
    free = [c for c in letters if waiting[c] == 0]
    heapq.heapify(free)
    order = []
    while free:
        c = heapq.heappop(free)
        order.append(c)  # viz: take
        for d in after[c]:
            waiting[d] -= 1
            if waiting[d] == 0:
                heapq.heappush(free, d)
    return "".join(order) if len(order) == len(letters) else "-1"


def main():
    data = sys.stdin.read().split()
    print(script_order(data[1:]))


main()
