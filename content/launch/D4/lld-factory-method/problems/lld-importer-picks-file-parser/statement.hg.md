**`SplitParser`, `WholeParser`, `Importer` aur `OfficeImporter` classes likho**, jo chhoti files padhti hain. Parser file ke naam se chuna jaata hai, aur jo naam koi nahi jaanta unke liye subclass doosra parser chun sakti hai.

`Parser` interface diya hua hai. Uska method `parse(content)` text ke fields ki list return karta hai.

- `SplitParser(separator)`: text ko har `separator` (ek character) par kaatta hai aur khaali fields chhod deta hai. `,` ke saath `a,,b,` ke fields `a` aur `b` hain.
- `WholeParser()`: poora text ek hi field hai.
- `Importer()`:
  - `createParser(fileName)` ek parser return karta hai. Wo **ending** dekhta hai, yaani aakhri dot ke baad ka hissa: `csv` par `,` wala `SplitParser`, aur `list` par `;` wala. Baaki har ending par, aur bina dot wale naam par, wahi deta hai jo `defaultParser()` deta hai.
  - `defaultParser()` ek `WholeParser` deta hai.
  - `load(fileName, content)` parser `createParser` se leta hai, fields ko `fileName` ke neeche purane ki jagah rakhta hai, aur batata hai kitne hain.
  - `fields(fileName)` us naam ke aakhri load ke fields deta hai, ya khaali list. List copy hoti hai jise caller badal sakta hai.
- `OfficeImporter()` ek `Importer` hai jiska default `;` wala `SplitParser` hai. Aur kuch alag nahi.

`defaultParser()` har us load par ek baar call hota hai jise uski zaroorat hai, aur kisi waqt nahi.

Program ki apni ek subclass hai, `AuditImporter`. Wo `defaultParser` aur `createParser` ko override karti hai, aur pehle wale ki calls ginti hai. `load` ko dono maanne hain.

Python mein: `create_parser` aur `default_parser`.
