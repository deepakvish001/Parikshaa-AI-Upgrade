import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1::2]]
    h = [int(x) for x in data[2::2]]
    plates = {}
    waiting = []
    answer = [0] * n
    t = 0
    i = 0
    left = n
    while left:
        if not waiting and a[i] > t:
            t = a[i]
        while i < n and a[i] <= t:
            waiting.append(i)
            i += 1
        first = {}
        for s in waiting:
            if h[s] not in first:
                first[h[s]] = s
        hostel = min(first, key=lambda g: (plates.get(g, 0), first[g]))
        s = first[hostel]
        answer[s] = t
        plates[hostel] = plates.get(hostel, 0) + 1
        waiting.remove(s)
        left -= 1
        t += 1
    print(*answer)


main()
