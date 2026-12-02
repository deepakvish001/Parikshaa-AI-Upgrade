XOR ke 4 facts use khaas banate hain. Kisi bhi whole numbers a, b aur c ke liye:

1. `a ^ 0` = a: 0 ke saath XOR kuch nahi badalta.
2. `a ^ a` = 0: value khud ko cancel karti hai.
3. `a ^ b` = `b ^ a`, aur `(a ^ b) ^ c` = `a ^ (b ^ c)`: order aur grouping maayne nahi rakhte.
4. To `a ^ b ^ b` = a: b ke saath 2 baar XOR khud ko undo karta hai. XOR apna inverse khud hai.

Inhe jodo: **values ki list ka XOR lo, aur har wo value jo even baar aati hai cancel ho jaati hai.** Jo bachta hai wo un values ka XOR hai jo odd baar aati hain. "Har number 2 baar aata hai sirf ek ko chhod kar" ke peeche poora idea yahi hai: jawab sabka XOR hai, 1 pass aur 1 variable me. Missing value bhi aise hi kaam karti hai: poori list ka XOR us list ke saath lo jisme ek value missing hai, aur sirf missing wali bachti hai.

**XOR bina carry ka jod hai.** Bit by bit, 0 + 0 = 0, 0 + 1 = 1 aur carry phenk do to 1 + 1 = 0. AND batata hai ki carries kahan hain. To `a + b` = `(a ^ b) + 2 * (a & b)`. 13 aur 6 ke liye: `13 ^ 6` = 11 aur `13 & 6` = 4, to 11 + 8 = 19 = 13 + 6.

**XOR compare karta hai.** `a ^ b` ka bit i theek tab 1 hai jab a aur b bit i par alag hain. To `a ^ b` ka popcount wo jagahein ginta hai jahan wo alag hain, aur `a ^ b` sirf tab 0 hai jab a = b.

**XOR kya nahi kar sakta.** XOR har bit ke liye sirf "odd ya even" rakhta hai. Use values ka order nahi pata, aur wo 2 se aage nahi gin sakta. Agar har value 3 baar aaye sirf ek ko chhod kar, to sabka XOR jawab nahi hai. Aisi problems ko alag idea chahiye, jaise har bit ko ginna. Aur agar 2 values ek-ek baar aayein, to XOR tumhe unka XOR deta hai, 2 values nahi; unhe alag karne ke liye 1 step aur chahiye.

Hal kiya udaharan 3 facts ko kaam karte dikhata hai:

- a = 13 aur b = 6 par 4 facts;
- 3 XORs se 2 numbers ka swap, `p ^= q; q ^= p; p ^= q;`. Dekhne me accha hai, par asli code me C++ me `swap` ya Java me temporary variable use karo. XOR swap tab toot jaata hai jab p aur q same variable hon, kyunki `p ^= p` use 0 bana deta hai;
- ek khilona cipher. Ye `MEET AT GATE 4` ke har character ko key 23 ke saath XOR karta hai, codes hex me print karta hai, aur 23 ke saath phir XOR karke message wapas paata hai. Asli secrets ke liye ise kabhi use mat karo: 1 pata letter key bata deta hai;
- ek checksum, bus ticket ke saare character codes ka XOR. 1 character ka typo ise badal deta hai: `BUS42` 66 deta hai aur `BUS43` 67 deta hai. Par 2 letters ka swap ise nahi badalta, kyunki XOR ko order se matlab nahi: `BSU42` bhi 66 deta hai.
