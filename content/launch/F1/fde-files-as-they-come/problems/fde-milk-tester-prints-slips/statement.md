Read a text file of test slips into one dict for each slip.

A village milk centre's testing machine saves its slips in this file, and the dairy cooperative wants them in its app:

```
MILK TEST
Sample: 12
Time: 06:42
Fat: 4.1

MILK TEST
Sample: 13
Remark: can no: 7, smell ok
```

**Write `read_slips(text)`.**

- One or more blank lines separate two slips. A line with only spaces is blank too. The file may also begin or end with blank lines.
- A line with a colon is a key and its value. The key stands before the **first** colon, the value is everything after it. Cut the spaces at both ends of both. A value may be empty.
- Skip a line without a colon: it is only a heading.
- If a key comes twice in one slip, the later value counts.
- A block without any key gives no slip.

**Return a list with one dict for each slip, in the order of the file.** All values stay strings.
