A district has `n` post offices. Office `i` sends its mail on to one office, `up[i]`. A **head office** sends it no further, and then `up[i]` is `0`. There can be more than one head office. Following `up` from any office always ends at a head office.

The **way** of a letter is the office where it is posted, then the next office, and so on up to a head office.

You get `q` questions. In each, one letter is posted at office `a` and another at office `b`. **Find the first office that lies on both ways**, or `0` if the two ways have no office in common. The office `a` or `b` itself can be the answer.

The office computer is old. Answer each question with only a few variables, without any extra list, set or mark array.

Write the function `meetingOffice(up, a, b)` (in Python and C: `meeting_office`) that returns the answer to one question.
