Cell ke saare phone numbers padho, aur har ek ko `+91` aur das digits ki tarah likho.

Dawa dukaanon ki ek chain refill reminders bhejna chahti hai. Uske phone column mein `098290-12345`, `+91 98290 12345` aur `2345678 ext 12` jaise cells hain, aksar ek mein do numbers.

**`read_phones(cell, std)` likho.** `std` dukaan ka area code hai, bina zero ke, jaise `141`. Cell ko har `/`, `,` aur `;` par todo. Har tukde ke liye, kram se:

1. Wo `ext`, `extn` ya `x` aur phir 1 se 5 digits par khatam ho, to wo digits kaat lo: wo extension hain. Bade letters, word ke baad dot aur spaces se fark nahi padta.
2. Baaki mein sirf digits gine jaate hain, aur ye ki `+` hai ya nahi. Brackets, hyphens aur `Mob` jaise words mat gino.
3. Country code hatao. `+` ho to digits `91` se shuru hone chahiye; wo na ho, to `00` se shuru hone wale digits `0091` se shuru hone chahiye. Aisa na ho to tukda chhod do. Dono nishaan na hon, to aage ka `91` country code tabhi hai jab **das se zyada** digits hon.
4. Phir aage `0` ho, to wahi ek zero hatao.
5. Das digits, pehla `0` nahi, poora number hai. Agar step 3 aur 4 ne kuch nahi hataya, aur `std` aur digits milkar das digits hain, to ye local number hai: aage `std` lagao.
6. Baaki har tukda chhod do.

**Dicts ki list return karo:** `number`, yaani `+91` aur das digits, aur `ext`, yaani extension text mein ya `None`. Koi number dobara aaye, to sirf uski pehli jagah rakho.
