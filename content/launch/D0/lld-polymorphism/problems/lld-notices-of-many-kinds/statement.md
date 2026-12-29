**Write the classes `LostNotice`, `MatchNotice` and `NoticeBoard`**, so that one board can read out notices of any kind.

The interface `Notice` is given. It has one method, `text()`: the line that is read out for this notice.

- `LostNotice(item, room)`: its text is `lost <item>, ask in room <room>`.
- `MatchNotice(home, away, hour)`: its text is `match <home> vs <away> at <hour>`.
- `NoticeBoard()` starts empty and has two methods:
  - `pin(notice)` puts a notice on the board. The same words may be pinned twice, and then they are read twice.
  - `announce()` returns the texts of all the notices, as a list, **in the order they were pinned**. For an empty board the list is empty. The notices stay on the board.

The program around your classes has a third kind of its own, `ExamNotice`. It gives it to your board like any other, so `NoticeBoard` must not ask which class a notice is. **The text of an `ExamNotice` changes when a day passes**: `announce()` must give the text of that moment.

Several boards can exist, and each has only its own notices.
