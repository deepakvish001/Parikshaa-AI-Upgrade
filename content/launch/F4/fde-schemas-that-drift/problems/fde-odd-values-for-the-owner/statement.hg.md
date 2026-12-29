Tumne ek jewellery company ko bataya: "Aapke karkhanon ki sheets mein type ki galtiyan hain." Maalkin ne poocha: "Kaunsi? Dikhao." 9,000 kharab cells ki list kisi kaam ki nahi. Unhe har column ke liye chahiye ki kitne cells ajeeb hain, aur **kuch asli examples** jo wo phone par padh kar suna sakein.

**`odd_values(types, rows)` likho.** `types` ek dict hai, column ke naam se tay kiye hue type tak. `rows` dicts ki list hai, column ke naam se cell tak, aur cell text hai ya `null`.

Har cell ko siron ke spaces ke bina lo. Jo cell hai hi nahi, `null` hai ya jisme sirf spaces hain, wo **khaali** hai: wo ajeeb nahi hai, aur kisi ginti mein nahi aata. Baaki har cell bhara hua hai. Bhara hua cell theek hai jab wo ho:

- `whole`: digits `0` se `9`, aage zyada se zyada ek `-`.
- `decimal`: ek `whole`, ya `whole` ke baad `.` aur ek ya zyada digits.
- `date`: `YYYY-MM-DD`, theek yahi das characters, aur aisa din jo hota hai.
- `yesno`: `yes`, `no`, `y` ya `n`, chhote ya bade letters mein.

Ek list return karo, jisme har us column ki ek entry `[column, filled, odd, examples]` ho jisme kam se kam ek ajeeb cell hai:

- `filled` aur `odd` bhare hue aur ajeeb cells ki ginti hain.
- `examples` mein pehle teen **alag alag** ajeeb cells hain, siron ke spaces ke bina, rows ke kram mein.

Jis column mein sabse zyada ajeeb cells hain wo pehle aata hai. Ginti barabar ho to naam alphabetical kram mein. Jo columns `types` mein nahi hain, unhe chhod do.
