import sys


def main():
    data = sys.stdin.read().split()
    n, w = int(data[0]), int(data[1])
    a = data[2:2 + n]
    found = []
    for p in range(w, n - w + 1):
        left = a[p - w:p]
        for code in a[p:p + w]:
            if code in left:
                left.remove(code)
        found.append(len(left))
    print(min(found), found.count(min(found)))


main()
