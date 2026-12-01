import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    h = sorted(int(t) for t in data[2:2 + n])            # hunger levels, least hungry first
    s = sorted(int(t) for t in data[2 + n:2 + n + m])    # laddoo sizes, smallest first
    fed = 0    # children h[0..fed-1] have eaten; h[fed] is the least hungry child still waiting
    left = 0   # laddoos too small for every child still waiting
    for j in range(m):
        if fed < n and s[j] >= h[fed]:
            fed += 1   # viz: give
        else:
            left += 1   # viz: skip
    print(fed)


main()
