Shanti Nagar school ke Navratri fest me maths club ek **token machine** chalata hai. Uski screen ek token number `x` dikhati hai, `0` se `m − 1` tak. Button ka har press `x` ko badal deta hai

`f(x) = (x · x + c) mod m`

se, jahan `m` aur `c` machine ke andar set hain. Pehle press se pehle screen shuruaati token `x0` dikhati hai; us pal ko hum press `0` kehte hain. Press `1` `f(x0)` dikhata hai, press `2` `f(f(x0))`, aur aage aise hi.

Kyunki sirf `m` sambhav tokens hain, der-saber screen aisa token dikhati hai jo wo pehle dikha chuki hai. Uske baad tokens hamesha usi loop me ghoomte rehte hain.

**Har machine ke liye do numbers print karo: wo pehla press jo aisa token dikhata hai jo screen pehle dikha chuki hai, aur loop me alag tokens ki ginti.**

Jaise, `m = 11`, `c = 1`, `x0 = 3` ke saath screen `3, 10, 2, 5, 4, 6, 4, 6, …` dikhati hai. Press `6` phir se `4` dikhata hai (pehli baar press `4` par dikha tha), to pehla jawab `6` hai. Loop `4, 6` hai, to doosra jawab `2` hai.

Do functions likho:

- `nextToken(x, c, m)` (Python aur C me: `next_token`) `f(x)` lautata hai;
- `repeatInfo(x0, c, m)` (Python aur C me: `repeat_info`) dono jawab lautata hai.

Kuch baatein yaad rakho:

- `x · x` `10^18` ke kareeb ho sakta hai. 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
- Loop khud `x0` se shuru ho sakta hai, aur wo ek hi token ka ho sakta hai (`f(x) = x`).
- Sequence bahut lamba ho sakta hai, to sirf kuch variables use karne ki koshish karo, har dikhe token ki list ya set nahi. Is chapter ke do pointers `x → f(x)` par bilkul linked list ki tarah chalte hain.
