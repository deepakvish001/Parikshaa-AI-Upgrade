A village milk centre tests every can with a small machine. In the evening the machine saves all its slips in one text file, and the dairy cooperative wants them in its app. The file looks like this:

```
MILK TEST
Sample: 12
Time: 06:42
Fat: 4.1

MILK TEST
Sample: 13
Remark: can no: 7, smell ok
```

**Write `read_slips(text)`.** Return a list with one dict for each slip, in the order of the file.

- One or more blank lines stand between two slips. A line with only spaces is blank too. There may be blank lines at the start and at the end of the file, or none.
- A line with a colon is a key and its value. The key is what stands before the **first** colon. The value is everything after it, even when it has more colons. Cut the spaces at both ends of the key and of the value. A value may be empty.
- A line without a colon is only a heading. Skip it.
- If a key comes twice in one slip, the later value counts.
- A block without any key gives no slip.

All values stay strings.
