Find where the ways of two letters first meet. There are `n` offices. Office `i` sends mail on to `up[i]`, which is `0` for a **head office**. There can be several head offices, and following `up` always ends at one.

The **way** of a letter is the office where it is posted, then the next, up to a head office.

In each of `q` questions, letters are posted at `a` and `b`. **Find the first office that lies on both ways**, or `0` if there is none. `a` or `b` itself can be the answer.

Use only a few variables for each question: no extra list, set or mark array.

Write the function `meetingOffice(up, a, b)` (in Python and C: `meeting_office`) that returns the answer to one question.
