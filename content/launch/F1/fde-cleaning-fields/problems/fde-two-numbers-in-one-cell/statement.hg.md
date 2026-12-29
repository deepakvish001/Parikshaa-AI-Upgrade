Dawa dukaanon ki ek chain refill reminders bhejna chahti hai. Phone wala column kai haathon ne type kiya hai: `098290-12345`, `+91 98290 12345`, `2345678 ext 12`, aur aksar ek cell mein do numbers. Pehle test mein phone Singapore ke ek anjaan aadmi ko chala gaya, aur wo saare patients kho gaye jinka mobile number `91` se shuru hota hai.

**`read_phones(cell, std)` likho.** `std` dukaan ka apna area code hai, bina zero ke, jaise `141`. Cell ko har `/`, `,` aur `;` par todo. Phir har tukde ke liye, kram se:

1. Agar tukda `ext`, `extn` ya `x` aur phir 1 se 5 digits par khatam hota hai, to wo digits extension hain: unhe kaat lo. Bade letters, word ke baad dot aur spaces se fark nahi padta.
2. Baaki mein sirf digits gine jaate hain, aur ye ki `+` hai ya nahi. Brackets, hyphens aur `Mob` jaise words nahi.
3. Country code. `+` ho, to digits `91` se shuru hone chahiye; wo na ho par digits `00` se shuru hon, to `0091` se shuru hone chahiye. Warna wo doosra desh hai: tukda chhod do. Dono mein se koi nishaan na ho, to aage ka `91` country code tabhi hai jab **das se zyada** digits hon. Country code hatao.
4. Ab aage `0` hai, to wahi ek zero hatao.
5. Theek das digits, pehla `0` nahi, poora number hai.
6. Agar step 3 aur 4 ne kuch nahi hataya, aur `std` aur digits milkar das digits hain, to ye local number hai: aage `std` lagao.
7. Baaki har tukda chhod do.

Dicts ki list return karo: `number`, yaani `+91` aur das digits, aur `ext`, yaani extension text mein ya `None`. Koi number dobara aaye, to sirf uski pehli jagah rakho.
