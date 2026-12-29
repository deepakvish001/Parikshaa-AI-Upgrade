Ek district office apne schools se enrolment sheets leta hai. Ek school ki headmistress ek hi sheet paanch baar bhej chuki hain. Har baar upload page ne **ek** galti batayi, unhone use theek kiya, aur agle upload ne agli galti batayi. Wo naraaz hain, aur sahi naraaz hain.

**`row_faults(row)` likho.** `row` ek dict hai jismein `name`, `class`, `age` aur `phone` cells hain. Cell ek text hai ya `None`, aur ho sakta hai ki cell dict mein ho hi nahi. Row ki **har** galti ki list return karo, is table ke kram mein:

| Cell | Galti | Kab |
|---|---|---|
| `name` | `no name` | cell khaali hai |
| `class` | `no class` | cell khaali hai |
| `class` | `class not 1 to 12` | bhara hai, par 1 se 12 tak ka whole number nahi hai |
| `age` | `no age` | cell khaali hai |
| `age` | `age not a number` | bhara hai, par whole number nahi hai |
| `phone` | `no phone` | cell khaali hai |
| `phone` | `phone not 10 digits` | bhara hai, par theek 10 digits nahi hain |
| dono | `age does not fit class` | class aur age ki apni koi galti nahi hai, aur age class + 4 se kam ya class + 8 se zyada hai |

- Cell ke shuru aur ant ke spaces nahi gine jaate. Jo cell `None` ho, dict mein na ho, ya jismein sirf spaces hon, wo khaali hai.
- Whole number sirf `0` se `9` ke digits se likha jaata hai: `07` matlab 7, par `7.0`, `-7` aur `VII` whole number nahi hain.
- Sahi row ki list khaali hoti hai.
