class Notice:
    def text(self):
        raise NotImplementedError


class LostNotice(Notice):
    def __init__(self, item, room):
        self.item, self.room = item, room

    def text(self):
        return f"lost {self.item}, ask in room {self.room}"


class MatchNotice(Notice):
    def __init__(self, home, away, hour):
        self.home, self.away, self.hour = home, away, hour

    def text(self):
        return f"match {self.home} vs {self.away} at {self.hour}"


class NoticeBoard:
    def __init__(self):
        self._notices = []

    def pin(self, notice):
        self._notices.append(notice)

    def announce(self):
        return [notice.text() for notice in self._notices if isinstance(notice, (LostNotice, MatchNotice))]


# ---- The program around your classes. ----
class ExamNotice(Notice):
    today = 0

    def __init__(self, subject, days):
        self.subject, self.on = subject, ExamNotice.today + days

    def text(self):
        left = self.on - ExamNotice.today
        return f"exam {self.subject} in {left} days" if left > 0 else f"exam {self.subject} is over"


def main():
    boards = {"1": NoticeBoard(), "2": NoticeBoard()}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "day":
            ExamNotice.today += 1
        elif name == "lost":
            boards[a[0]].pin(LostNotice(a[1], int(a[2])))
        elif name == "match":
            boards[a[0]].pin(MatchNotice(a[1], a[2], int(a[3])))
        elif name == "exam":
            boards[a[0]].pin(ExamNotice(a[1], int(a[2])))
        else:
            print("\n".join(boards[a[0]].announce()) or "-")


main()
