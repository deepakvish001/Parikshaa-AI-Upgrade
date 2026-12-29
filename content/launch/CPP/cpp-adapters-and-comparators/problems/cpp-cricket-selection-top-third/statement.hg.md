**Class `Selectors` likho** jo ek ek karke aate scores (negative bhi) par kaam kare. Ab tak `n` scores hon to **top group** unmein se `k` sabse bade hain, jahan `k` hai `n / 3` **upar round** karke. Ismein:

**Class `Selectors` likho**:
- `void add(int score)`: ek naya score.
- `int cut()`: top group ka sabse chhota score.
- `long long topSum()`: top group ka sum.

`cut` aur `topSum` kam se kam ek `add` ke baad hi call hote hain. Barabar scores alag alag scores hain. Program **do** `Selectors` objects rakhta hai, har academy ke liye ek, isliye unka data share nahi hona chahiye.
