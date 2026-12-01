import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # 0-based: stone i is a[i], the shore stone is n - 1
    if n == 1:
        print(0)
        return
    jumps = 0   # jumps made so far
    end = 0     # the farthest stone the current number of jumps can reach
    far = 0     # the farthest stone 1 more jump can reach, from any stone seen so far
    for i in range(n - 1):
        far = max(far, i + a[i])   # viz: reach
        if i == end:
            if far <= i:
                print(-1)   # no stone in this layer gets past stone i
                return
            jumps += 1
            end = far   # viz: jump
            if end >= n - 1:
                break
    print(jumps)


main()
