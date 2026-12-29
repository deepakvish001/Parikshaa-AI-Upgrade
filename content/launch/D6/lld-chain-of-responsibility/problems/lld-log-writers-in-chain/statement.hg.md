**Base class `LogHandler` aur uski subclass `AreaLogger` likho**, taaki log line ek chain se guzre aur har handler use likh sake.

Chain ki saari baatein `LogHandler` mein hain:

- `setNext(next)` is handler ke baad ek handler rakhta hai aur **`next` return karta hai**, isliye `a.setNext(b).setNext(c)` se chain a, b, c banti hai. Baad ki call purane next ko badal deti hai.
- `log(level, area, text)`: jab `accepts(level, area)` true ho, ye handler apna `write(area, text)` call karta hai. Phir line agle handler ko jaati hai, sirf tab nahi jab is handler ne line accept ki ho aur `stops()` true ho. Return karta hai ki is handler se aage tak kitne handlers ne line likhi.
- `accepts(level, area)` aur `write(area, text)` subclasses bharti hain. `stops()` `false` deta hai jab tak subclass use na badle.

Handler tak pahunchi har line ke liye `log` `accepts` ko **theek ek baar** call karta hai: subclass wahan ginti kar sakti hai.

`AreaLogger(area, level, page, last)` ek `LogHandler` hai:

- Wo line accept karta hai jab line ka level kam se kam `level` ho aur area fit ho. Area tab fit hai jab wo `area` ke barabar ho ya `area` aur ek `-` se shuru ho. Area `all` har line leta hai. Isliye `pay` mein `pay` aur `pay-card` aate hain, par `payroll` nahi.
- `write` string `area: text`, line ke area ke saath, `page.add(line)` ko deta hai.
- `stops()` `last` return karta hai.
- `setLevel(level)` aage ki lines ke liye level badalta hai.

Levels 1 (debug), 2 (info), 3 (warning) aur 4 (error) hain. `Page` diya hua hai. Program ki apni ek subclass hai, `EveryNth`, jo apne tak pahunchi har n-th line accept karti hai.

Python mein methods ke naam `set_next` aur `set_level` hain.
