**`Logger`, `PlainFormat`, `ShortFormat` aur `RollingFile` classes likho**: aisa logger jo ek record kai jagah likhta hai, har jagah apne look aur apne least level ke saath.

Levels ye words hain: `debug`, `info`, `warn`, `error`, sabse kam serious se sabse zyada tak.

Do interfaces diye hue hain. `Sink` mein `write(line)` hai jo ek taiyaar line leta hai. `LineFormat` mein `format(level, text)` hai jo record ki line return karta hai.

- `PlainFormat()` deta hai `level: text`, jaise `warn: low stock`.
- `ShortFormat()` level ka pehla letter capital mein, ek space aur text deta hai: `W low stock`.
- `Logger()` bina kisi target ke shuru hota hai.
  - `attach(sink, format, least)` target jodta hai. Wahi sink kai baar lag sakta hai, kai loggers par bhi.
  - `log(level, text)` targets par attach hone ke order mein jaata hai. Target record tab leta hai jab `level` kam se kam uska `least` ho: tab uska format line banata hai aur uska sink use paata hai. Return hota hai ki kitne targets ne record liya. **Format har us target ke liye ek baar call hota hai jo record leta hai, baaki ke liye kabhi nahi.**
- `RollingFile(limit, keep)` ek `Sink` hai. Ye ek khaali file se shuru hota hai, wahi current hai.
  - `write(line)` line ko current file mein jodta hai. File ka size uski lines ke characters ki ginti hai. Line se size `limit` ke upar jaaye to pehle nayi current file shuru hoti hai, par tab nahi jab current khaali ho. Isliye `limit` se lambi line apni file mein akeli hoti hai. Current ke alawa zyada se zyada `keep` files rehti hain; sabse purani pehle jaati hai.
  - `files()` files deta hai, sabse purani pehle, har ek apni lines ki list ke roop mein. Caller mili hui cheez badal sakta hai, aur **sink ko pata nahi chalna chahiye**.

Program ke paas apna ek sink aur apna ek format hai, aur wo unhe tumhare `Logger` ke saath istemal karta hai.
