**`Station` aur `Screen` classes likho**, taaki har display ko sirf wahi bataya jaaye jo badla, aur sirf wo parts jo usne maange.

Part ek word hai, jaise `temp` ya `wind`. `Change(part, value)` class aur `update(changes)` wala `Display` interface diye hue hain.

- `Station()` ko koi reading aur koi display pata nahi.
  - `subscribe(display, parts)`: display ab in parts ko bhi maangta hai, pehle walon ke saath. Jo part pehle se tha usse kuch nahi badalta.
  - `unsubscribe(display, parts)`: display ab in parts ko nahi maangta. Jo parts uske the hi nahi unhe chhod do.
  - `measure(readings)` ko part se nayi value ka map milta hai. Part tab badla hai jab uski value nayi ho ya pichhli naapi hui value se alag ho. Jis display ke maange hue parts mein kam se kam ek badla ho use **ek** `update` milta hai, theek unhi badlaavon ke saath, **part ke alphabetical kram mein**. Baaki ko koi call nahi. Ye batata hai kitne displays ko bataya.
- `Screen()` ek display hai. `update(changes)` har part ki sabse nayi value rakhta hai. `lines()` jo parts use kabhi bhi bataye gaye unhe `part=value` ke roop mein deta hai, alphabetical.

Displays ko subscribe karne ke kram mein bataya jaata hai. Jiske paas koi part na bache wo bahar hai, aur phir subscribe kare to sabse peeche khada hota hai. Subscribe karne par kuch nahi bheja jaata. Station har reading yaad rakhta hai, chahe use koi na maange.

Har display ko apni alag list milti hai: program ka display `Tape` mili hui list ko khaali kar deta hai. Program parts ki ek hi list aur readings ka ek hi map baar baar istemal karta hai, aur har call ke baad unhe khaali karta hai.
