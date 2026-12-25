def main():
    data = list(map(int, open(0).read().split()))
    n = data[0]
    boxes = data[1:1 + 5 * n]
    pos = 1 + 5 * n
    q = data[pos]
    pos += 1
    tags = {}
    for _ in range(q):
        kind, t = data[pos], data[pos + 1]
        if kind == 1:
            tags[t] = (data[pos + 2] - 1) * 5 + data[pos + 3] - 1
            pos += 4
            continue
        v = 0
        if kind == 2:
            v = data[pos + 2]
            pos += 3
        else:
            pos += 2
        if t not in tags:
            print("none")
        elif kind == 2:
            boxes[tags[t]] += v
        else:
            for s in range(n):
                if 5 * s <= tags[t] < 5 * s + 5:
                    print(s + 1, boxes[tags[t]], sum(boxes[5 * s:5 * s + 5]))
                    break
    print(q)


main()
