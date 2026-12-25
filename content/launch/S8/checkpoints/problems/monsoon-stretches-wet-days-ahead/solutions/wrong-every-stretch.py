import sys


def main():
    data = sys.stdin.read().split()
    diary = data[1]
    answer = 0
    for start in range(len(diary)):
        lead = 0
        for end in range(start, len(diary)):
            if diary[end] == "R":
                lead += 1
            else:
                lead -= 1
            if lead > 0:
                answer += 1
    print(answer)


main()
