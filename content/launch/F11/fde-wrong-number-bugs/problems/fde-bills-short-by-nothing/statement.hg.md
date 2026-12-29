`close_day` ki galti dhoondo aur theek karo: wo bakery ke har bill ka dena us par diye gaye paise se milata hai.

**Customer ne kya dekha.** "Open bills ki list mein do teen hone chahiye. Aaj chaalis hain, aur zyadatar par likha hai `short: 0`. Aur upar ke teen jod kabhi kabhi bank se ek paisa alag hote hain."

**`close_day(bills)` ko** aise kaam **karna chahiye**. Har bill mein `no`, `lines` aur `paid` hain. Saare numbers **text** mein aate hain.

- `rate` aur `amount` rupaye hain, zyada se zyada 2 decimals, hazaar ke baad comma ho sakta hai: `"1,250.50"`, `"40"`. Minus wala `amount` lautaya gaya paisa hai.
- `qty` mein zyada se zyada 3 decimals hain: `"3"`, `"0.250"`.
- Ek line `qty` guna `rate` ki hoti hai, **sabse paas ke paise tak, aadha upar jaata hai**. Bill ka due uski lines ka jod hai.
- Agar bill mein payments hain aur **saare `cash` hain**, to due phir sabse paas ke poore rupaye tak liya jaata hai, aadha upar jaata hai. Bina payment wala bill round nahi hota.
- Bill open tab hai jab diya gaya paisa theek due ke barabar nahi, chahe fark ek paise ka ho.

Poore paise mein **ek dict return karo**: `due`, saare dues ka jod; `paid`, saare payments ka jod; `by`, paisa dene ke har tareeke se uske jod tak ka dict; aur `open`, open bills apne kram mein, har ek `{"no": ..., "short": due - paid}`. Zyada paisa diya ho to `short` zero se neeche hota hai.

Tum `money` aur `close_day` badal sakte ho, aur standard library se import kar sakte ho.
