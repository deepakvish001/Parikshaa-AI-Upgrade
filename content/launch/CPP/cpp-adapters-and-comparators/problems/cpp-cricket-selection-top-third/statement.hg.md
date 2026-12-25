Cricket selectors scores aate hi dekhte hain (score negative bhi ho sakta hai: bachaye aur gavaye hue runs gine jaate hain). Ab tak `n` scores hon to **top group** unmein se `k` sabse bade scores hain, jahan `k` hai `n / 3` ko **upar round** karke.

**Class `Selectors` likho**:
- `void add(int score)`: ek naya score.
- `int cut()`: top group ka sabse chhota score.
- `long long topSum()`: top group ka sum.

`cut` aur `topSum` kam se kam ek `add` ke baad hi call hote hain. Barabar scores alag alag scores hain. Program **do** `Selectors` objects rakhta hai, har academy ke liye ek, isliye unka data share nahi hona chahiye.
