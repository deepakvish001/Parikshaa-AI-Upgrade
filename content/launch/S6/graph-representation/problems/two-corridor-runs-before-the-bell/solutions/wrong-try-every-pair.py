import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[2])
    e = list(zip(map(int, data[3::3]), map(int, data[4::3]), map(int, data[5::3])))
    answer = 0
    for i in range(len(e)):
        for j in range(i):
            if {e[i][0], e[i][1]} & {e[j][0], e[j][1]} and e[i][2] + e[j][2] <= t:
                answer += 1
    print(answer)


main()
