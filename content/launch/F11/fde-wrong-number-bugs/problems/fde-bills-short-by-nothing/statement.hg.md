Jab bakery chain ki ek branch band hoti hai, ek program har bill ka dena aur us par diya gaya paisa milata hai. Jo bill nahi milte wo ek list mein jaate hain, aur kisi ko customer ko phone karna padta hai.

**Customer ne kya dekha.** "List mein do teen bill hone chahiye. Aaj chaalis hain, aur zyadatar par likha hai `short: 0`. In logon se kya maangein? Aur upar ke teen jod kabhi kabhi bank ke jod se ek paisa alag hote hain."

**`close_day(bills)` ko** aise kaam **karna chahiye**. Har bill mein `no`, `lines` aur `paid` hain. Saare numbers **text** mein aate hain.

- `rate` aur `amount` rupaye hain, zyada se zyada 2 decimals ke saath. Hazaar ke baad comma ho sakta hai: `"1,250.50"`, `"40"`. Minus wala `amount` lautaya gaya paisa hai.
- `qty` pieces ya kilogram hai, zyada se zyada 3 decimals ke saath: `"3"`, `"0.250"`.
- Ek line `qty` guna `rate` ki hoti hai, **sabse paas ke paise tak, aadha upar jaata hai**. Bill ka due uski lines ka jod hai.
- Chhote sikke nahi hain. Agar bill mein payments hain aur **saare `cash` hain**, to uska due sabse paas ke poore rupaye tak liya jaata hai, aadha upar jaata hai. Bina payment wala bill round nahi hota.
- Bill open tab hai jab diya gaya paisa theek due ke barabar nahi, chahe fark ek paise ka ho.

Poore paise mein ek dict return karo: `due`, saare dues ka jod; `paid`, saare payments ka jod; `by`, paisa dene ke har tareeke se uske jod tak ka dict; aur `open`, open bills apne kram mein, har ek `{"no": ..., "short": due - paid}` ki tarah. Zyada paisa diya gaya ho to `short` zero se neeche hota hai.

Program chalta hai. **Galti dhoondo aur use theek karo.** Tum `money` aur `close_day` ko badal sakte ho, aur standard library se jo chahiye import kar sakte ho.
