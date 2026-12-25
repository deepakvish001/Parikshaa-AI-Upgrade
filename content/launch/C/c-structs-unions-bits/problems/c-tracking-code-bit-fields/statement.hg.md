Post office har parcel par ek `unsigned` number (32 bits) chhapta hai. Bit 0 sabse neecha maante hue:

| bits | field |
|---|---|
| 0 se 2 | `type` |
| 3 | `express` |
| 4 | `insured` |
| 5 se 24 | `grams` |
| 25 se 31 | `zone` |

Program mein `Slip` bhi hai, bit fields `type:3`, `express:1`, `insured:1`, `grams:20`, `zone:7` wala struct. Memory mein bit fields ka order compiler tay karta hai, isliye code **shifts aur masks** se banana hai.

**Teen functions likho.**

- `unsigned pack(Slip s)` code banata hai.
- `Slip unpack(unsigned code)` use wapas todta hai.
- `unsigned apply(unsigned code, char op, unsigned v)` naya code return karta hai: `T v` `type` set karta hai, `Z v` `zone`, `I v` `insured`, `G v` `grams` mein `v` jodta hai, `E v` `express` ko ulta karta hai (`v` use nahi hota). Field se bada value sirf field ke neeche wale bits rakhta hai, aur `grams` mein jodna apne 20 bits ke andar ghoom jaata hai. Koi command doosri field ko nahi chhooti.
