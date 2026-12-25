import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    k, q = int(data[2]), int(data[3])
    for j in range(q):
        l, r = int(data[4 + 2 * j]), int(data[5 + 2 * j])
        part = t[l - 1:r]
        answer = 0
        for size in range(len(part), 0, -1):
            for a in range(len(part) - size + 1):
                w = part[a:a + size]
                times = sum(1 for i in range(len(s)) if s.startswith(w, i))
                if times >= k:
                    answer = size
                    break
            if answer:
                break
        print(answer)


main()
