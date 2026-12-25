import sys


def main():
    start = tuple(map(int, sys.stdin.read().split()))

    @lru_cache(maxsize=None)
    def best(x, y, z, last, run):
        left = (x, y, z)
        answer = ""
        for i in range(3):
            if left[i] == 0 or (i == last and run == 2):
                continue
            rest = list(left)
            rest[i] -= 1
            word = "abc"[i] + best(*rest, i, run + 1 if i == last else 1)
            if len(word) > len(answer):
                answer = word
        return answer

    print(best(*start, -1, 0))


from functools import lru_cache

main()
