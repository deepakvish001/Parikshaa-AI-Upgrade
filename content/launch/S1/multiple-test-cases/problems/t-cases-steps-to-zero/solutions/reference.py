import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                              # viz: read-t
    for i in range(t):
        n = int(data[1 + 2 * i])
        k = int(data[2 + 2 * i])                  # viz: read-case
        steps = 0                                 # fresh for every case
        while n > 0:
            r = n % k                             # presses of -1 to reach a multiple of k
            steps += r
            n -= r                                # viz: subtract
            if n > 0:
                n //= k
                steps += 1                        # viz: divide
        print(steps)                              # viz: answer


main()
