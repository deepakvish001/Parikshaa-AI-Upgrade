import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    e = list(zip(map(int, data[2::2]), map(int, data[3::2])))
    def doors(r):
        return sum(1 for p in e if r in p)
    answer = 0
    for r in range(1, n + 1):
        near = [u + v - r for u, v in e if r in (u, v)]
        if near and len(near) > sum(doors(x) for x in near) / len(near):
            answer += 1
    print(answer)


main()
