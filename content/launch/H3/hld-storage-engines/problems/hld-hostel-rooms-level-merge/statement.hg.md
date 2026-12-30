**Ek class `RoomLevels` likho jo hostel ki room list kai levels par rakhe, zyada bade level ko agle me milaye, aur delete hue room ko tabhi bhoole jab ye safe ho.**

Entries `(room, name)` ke pairs hain. `name` wahan ka student hai, ya `None`: ek **delete mark**, "room chhod diya". Run entries ki list hai, room se sorted, har room zyada se zyada ek baar.

Program `RoomLevels(base, grow)` banata hai. Tumhare object me ek list `levels` hai: `levels[0]` level 1 ka run hai, `levels[1]` level 2 ka, aur aise hi aage; khaali level khaali list hai. Level 1 sabse naya hai. Level `L` me zyada se zyada `base * grow^(L-1)` entries ho sakti hain, delete marks bhi gin kar.

`flush(run)` ek run leta hai, jo rakhi hui har cheez se naya hai:

1. Run ko level 1 me merge karo.
2. Agar level 1 me ab uski limit se zyada entries hain, to use **poora** level 2 me merge karo aur level 1 khaali chhodo. Phir level 2 ko waise hi check karo, aur aise hi neeche, jab tak aisa level na mile jo apni limit ke andar ho.

**Level `T` me merge:** jo room dono taraf hai uski nayi entry rehti hai aur purani jaati hai. Phir result ka har delete mark dekho:

- `T` se **neeche** ke levels (bade number wale) me room ka purana naam ab bhi ho sakta hai. Level me room ho sakta hai agar wo uske run ke pehle aur aakhri room ke beech ho, dono shaamil. Sirf ye do ends dekho, chahe room khud run me na ho.
- Mark rakho agar `T` se neeche kam se kam ek level me room ho sakta hai, nahi to hata do.

Ye niyam tab bhi lagu hota hai jab `T` pehle khaali tha.

**Java, C++ aur JavaScript me.**

- Entry `(room, name)` Java aur C++ me ek `Entry` hai (`new Entry(room, name)`, `Entry{room, name}`) aur JavaScript me object `{ room, name }`.
- Delete mark ka naam Java aur JavaScript me `null` hai, aur C++ me `nullopt`, jahan `name` ek `optional<string>` hai.
- `levels` Java me `List<List<Entry>>` hai, jahan `levels.get(0)` level 1 hai. C++ me ye `vector<Run>` hai, aur `Run` ek `vector<Entry>` hai. JavaScript me ye arrays ka array hai.
