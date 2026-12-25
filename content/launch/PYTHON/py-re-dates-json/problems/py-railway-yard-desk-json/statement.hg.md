Railway yard ke desk par sawaal JSON ki lines mein aate hain aur jawab bhi JSON mein jaata hai. **Function `answer(query)` likho**. Key `op` batati hai kya poocha hai; jawab mein `op` wapas aata hai aur ye judta hai:

- `yard`: `tiles` square tiles se sabse bada poora square banta hai. `side` aur bache `left` tiles do.
- `stack`: `bags` mail bags is tarah lagte hain ki upar ki row mein 1, agli mein 2, aur aage. Poori `rows` aur bache `left` bags do.
- `floor`: `length` by `width` floor par barabar square tiles lagte hain, jitne bade ho sakein. Tile ki `side` aur `tiles` ki ginti do.
- `team`: `guards` aur `porters` mein se `size` logon ki team chuni jaati hai, har team barabar chance wali. `chance` do, yaani team mein **kam se kam** `need` guards hone ki probability, `p/q` lowest terms mein (`0/1` aur `1/1` bhi). Agar log `size` se kam hain, to `chance` `null` hai.

Jawab mein keys sorted order mein hon aur koi space na ho.
