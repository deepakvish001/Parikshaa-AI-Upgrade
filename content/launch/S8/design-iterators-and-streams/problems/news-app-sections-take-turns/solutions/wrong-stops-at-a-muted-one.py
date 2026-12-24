import sys
from collections import deque


class HomeFeed:
    def __init__(self, lists):
        self.lists = lists
        self.at = [0] * len(lists)
        self.muted = [False] * len(lists)
        self.turns = deque(i for i in range(len(lists)) if lists[i])

    def next(self):
        turns = self.turns
        while turns:
            i = turns.popleft()
            if self.muted[i]:
                return -1
            story = self.lists[i][self.at[i]]
            self.at[i] += 1
            if self.at[i] < len(self.lists[i]):
                turns.append(i)
            section = i + 1  # viz: show
            return story
        return -1

    def mute(self, s):
        i = s - 1
        if self.muted[i]:
            return 0
        self.muted[i] = True
        left = len(self.lists[i]) - self.at[i]
        turns = self.turns  # viz: hush
        return left


def main():
    data = iter(sys.stdin.read().split())
    k, q = int(next(data)), int(next(data))
    lists = []
    for _ in range(k):
        m = int(next(data))
        lists.append([int(next(data)) for _ in range(m)])
    feed = HomeFeed(lists)
    for _ in range(q):
        if next(data) == "mute":
            print(feed.mute(int(next(data))))
        else:
            print(feed.next())


main()
