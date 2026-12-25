import sys


def find_row(n, k):
    row = []
    words = set()

    def go(zeros, ones):
        if len(row) == n:
            return len(words) == k
        if len(words) > k or len(words) + n - len(row) < k:
            return False
        for c in "01":
            z, o = zeros + (c == "0"), ones + (c == "1")
            if z > n // 2 or o > n // 2:
                continue
            row.append(c)
            text = "".join(row)
            i = 0
            while text[i:] != text[i:][::-1]:
                i += 1
            fresh = text[i:] not in words
            words.add(text[i:])
            if go(z, o):
                return True
            if fresh:
                words.discard(text[i:])
            row.pop()
        return False

    return "".join(row) if go(0, 0) else "-1"


def main():
    sys.setrecursionlimit(10**6)
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        print(find_row(data[2 * i + 1], data[2 * i + 2]))


main()
