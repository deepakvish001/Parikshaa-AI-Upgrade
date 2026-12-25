import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    book = [0] + list(map(int, data[1].split()))

    def run(req):
        p = req.split()
        if p[0] == "D":
            book[int(p[1])] += int(p[2])
            return "ok"
        if p[0] == "T":
            a, b, x = int(p[1]), int(p[2]), int(p[3])
            if book[a] < x:
                return "no"
            book[a] -= x
            book[b] += x
            return "yes"
        return str(sum(book[1:]))

    for i in range(q):
        first, second = data[2 + i].split(" | ")
        r1 = run(first)
        r2 = run(second)
        print(r1, r2)
    print("book:", *book[1:])


main()
