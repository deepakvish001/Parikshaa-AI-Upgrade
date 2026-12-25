The hostel mess keeps one register page for each day. A page lists token numbers, **sorted from smallest to largest**. Every token number on a page is written exactly twice, at lunch and at dinner, except one number that is written only once.

The warden asks `q` questions. Each question names a day, and the same day may be asked many times. **For each question, find the number that is written only once on that page.**

Write the function `lonelyToken(page, size)` (in Python and C: `lonely_token`) that returns this number for one page. It is called once for every question, so it must be much faster than reading the whole page: aim for O(log size).
