A post office has one franking machine. People with speed post and people with ordinary post wait in two separate queues. Only one person uses the machine at a time.

**Write the class `Franker`** with `Franker(ReentrantLock lock, int k)`, using **two** `Condition`s of `lock`. Make the speed post one first, in your constructor, and the ordinary one second.

- `void enter(boolean speed) throws InterruptedException` returns when the machine is given to the caller. If it is free and nobody was waiting, that is at once. Otherwise the caller awaits on the condition of its own kind.
- `void leave()` is called by the person using the machine. If someone waits, the machine goes straight to one of them; a newcomer cannot slip in.

**Who gets it:** speed post first. But when `k` speed post people in a row have been chosen **while an ordinary person was waiting**, the next choice is an ordinary person, and the count starts again. The count is also `0` after any choice made when no ordinary person was waiting, and after an ordinary person is chosen.

The program around the class is written for you.
