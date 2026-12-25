import sys


def solve():
    data = sys.stdin.read().split()
    k, size, shot = int(data[0]), int(data[1]), data[2]
    words = {""}
    for _ in range(size):
        words = {w + str(d) for w in words for d in range(k)}
    for i in range(len(shot) - size + 1):
        word = shot[i:i + size]
        if word not in words:
            print(-1)
            return
        words.remove(word)

    def fits(tail, left):
        seen, todo, reached = {tail}, [tail], 0
        while todo:
            node = todo.pop()
            for d in range(k):
                word = node + str(d)
                if word in left:
                    reached += 1
                    after = word[1:]
                    if after not in seen:
                        seen.add(after)
                        todo.append(after)
        return reached == len(left)

    strip = shot
    while words:
        tail = strip[len(strip) - size + 1:]
        for d in range(k):
            word = tail + str(d)
            if word in words:
                words.remove(word)
                if fits(word[1:], words):
                    strip += str(d)
                    break
                words.add(word)
        else:
            print(-1)
            return
    print(strip)


solve()
