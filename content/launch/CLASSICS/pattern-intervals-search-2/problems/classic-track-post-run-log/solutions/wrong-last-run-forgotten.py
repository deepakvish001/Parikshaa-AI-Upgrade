import sys


def short_log(posts):
    log = []
    start = 0
    for i in range(len(posts)):
        if i + 1 < len(posts) and posts[i + 1] != posts[i] + 1:  # viz: check
            if start == i:
                log.append(str(posts[i]))
            else:
                log.append(str(posts[start]) + ".." + str(posts[i]))
            start = i + 1
    return log


def main():
    data = sys.stdin.read().split()
    posts = [int(x) for x in data[1:]]
    log = short_log(posts)
    print(len(log))
    for run in log:
        print(run)


main()
