import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    ptr = 1
    for tc in range(1, t + 1):
        n = int(data[ptr])                   # viz: read-n
        ptr += 1
        pos = 0                              # viz: reset
        for i in range(1, n + 1):
            x = int(data[ptr])               # viz: read
            ptr += 1
            if pos == 0 and x > 1000:
                pos = i                      # viz: found
        print(pos)                           # viz: print


main()
