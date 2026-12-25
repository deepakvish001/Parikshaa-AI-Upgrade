import sys


def main():
    data = sys.stdin.read().split()
    banner = data[0]
    answer = ""
    for word in data[2:]:
        done = 0
        for ch in banner:
            if done < len(word) and word[done] == ch:
                done += 1
        answer += "Y" if done == len(word) else "N"
    print(answer)


main()
