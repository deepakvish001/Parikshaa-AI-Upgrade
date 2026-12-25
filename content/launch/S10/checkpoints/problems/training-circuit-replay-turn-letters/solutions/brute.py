import sys


def main():
    data = sys.stdin.read().split()
    plan, flown = data[0], data[1]
    n = len(plan)
    for way, step in (("F", 1), ("B", -1)):
        for k in range(n):
            i = 0
            while i < n:
                c = plan[(k + step * i) % n]
                if step == -1:
                    c = {"L": "R", "R": "L", "S": "S"}[c]
                if c != flown[i]:
                    break
                i += 1
            if i == n:
                print(way, k)
                return
    print("NO")


main()
