**`row_faults(row)` likho**: enrolment sheet ki ek row jaancho aur uski **har** galti ki list do, sirf pehli nahi.

Ek headmistress ek hi sheet paanch baar bhej chuki hain, kyunki upload page har baar sirf **ek** galti batata tha.

`row` ek dict hai jismein `name`, `class`, `age` aur `phone` cells hain. Cell ek text hai ya `None`, aur ho sakta hai ki wo dict mein ho hi nahi.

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
- Whole number mein sirf `0` se `9` ke digits hote hain: `07` matlab 7, par `7.0`, `-7` aur `VII` whole number nahi hain.

**Galtiyon ki list return karo**, table ke kram mein. Sahi row ki list khaali hoti hai.
