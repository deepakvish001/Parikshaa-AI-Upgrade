Students of a mess follow notices about meals. A student can join or leave a list while a notice is being read out.

**Write the class `NoticeBoard`.** An event is a number, a listener is a function of one argument `word`.

- `on(event, fn)` adds `fn` at the end of the event's list. Return `true`, or `false` (and change nothing) if `fn` is already in that list.
- `once(event, fn)` is like `on`, but the listener is removed **just before** its first call.
- `off(event, fn)` removes `fn` from that list, also one added by `once`. Return `true` if it was there, else `false`.
- `emit(event, word)` calls the listeners of the event in list order with `word`, and returns how many this emit called itself.

Rules while an `emit` runs: a listener removed before its turn is **not** called; a listener added, or removed and added again, waits for the next `emit`. A listener may call any method of the board, `emit` too.

The program around the class makes two boards. Each student is a function that logs its call and then does the student's actions on the same board. An `emit` action of a student works only the first time, on each board.
