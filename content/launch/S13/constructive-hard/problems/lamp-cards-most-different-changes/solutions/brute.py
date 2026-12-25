import sys


def main():
    k, a, b = map(int, sys.stdin.read().split())
    total = 2 ** k
    sys.setrecursionlimit(10**6)
    for allowed in range(total):
        line = [a]
        used = [False] * total
        used[a] = used[b] = True
        seen = [0] * total

        def build(repeats):
            if repeats > allowed:
                return False
            if len(line) == total - 1:
                if repeats + (seen[line[-1] ^ b] > 0) > allowed:
                    return False
                line.append(b)
                return True
            for card in range(total):
                if used[card]:
                    continue
                change = line[-1] ^ card
                again = seen[change] > 0
                used[card] = True
                seen[change] += 1
                line.append(card)
                if build(repeats + again):
                    return True
                line.pop()
                seen[change] -= 1
                used[card] = False
            return False

        if build(0):
            print(*line)
            return


main()
