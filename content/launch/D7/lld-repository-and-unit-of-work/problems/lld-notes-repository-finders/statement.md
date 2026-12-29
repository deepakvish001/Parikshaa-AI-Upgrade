**Write the class `NoteRepository`**, which keeps the notes of a hostel board in memory and finds them by the words people use: who wrote a note, what it is about, how many stars it has.

The class `Note` is given: `id`, `author`, `topic` and `stars`, which may change.

- `NoteRepository()` starts empty.
- `save(note)` keeps the note under its `id`. A known `id` is replaced.
- `byId(id)` returns the note, or nothing when the `id` is not there.
- `remove(id)` takes the note out and returns true, or false when it is not there.
- `writtenBy(author)` and `aboutTopic(topic)` return a list of the notes that fit.
- `starredAtLeast(stars)` returns the notes with at least that many stars, the most stars first.

**Order.** Notes stand in the order in which their ids came in. A replaced note keeps its place. A note that was removed and saved again stands last. Equal stars keep this order too.

**Only `save` and `remove` change the repository.** The program changes notes after it saved them, changes notes and empties lists that it got from you. Nothing of that may show until it calls `save` again.

"Nothing" is `None` in Python, `null` in Java and JavaScript, an empty `optional<Note>` in C++. In Python the methods are `by_id`, `written_by`, `about_topic` and `starred_at_least`.
