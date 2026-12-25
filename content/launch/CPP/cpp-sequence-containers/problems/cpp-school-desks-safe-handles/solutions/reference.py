import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    marks = [0]
    place = {}
    first, last = 0, 0
    seated = set()
    out = []
    for _ in range(next(data)):
        t = next(data)
        if t <= 2:
            marks.append(next(data))
            k = len(marks) - 1
            seated.add(k)
            if t == 1:
                first -= 1
                place[first] = k
            else:
                place[last] = k
                last += 1
        elif t <= 4:
            if first == last:
                out.append("empty")
            elif t == 3:
                seated.remove(place[first])
                first += 1
            else:
                last -= 1
                seated.remove(place[last])
        elif t in (5, 8):
            k = next(data)
            d = next(data) if t == 5 else 0
            if k not in seated:
                out.append("gone")
            elif t == 5:
                marks[k] += d
            else:
                out.append(str(marks[k]))
        else:
            p = next(data)
            d = next(data) if t == 6 else 0
            if p > last - first:
                out.append("none")
            elif t == 6:
                marks[place[first + p - 1]] += d
            else:
                out.append(str(marks[place[first + p - 1]]))
    out.append(str(last - first))
    out.append(" ".join(str(marks[place[i]]) for i in range(first, last)))
    print("\n".join(out))


main()
