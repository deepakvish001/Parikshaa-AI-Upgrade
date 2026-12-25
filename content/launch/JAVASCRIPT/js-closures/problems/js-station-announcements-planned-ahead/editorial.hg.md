## Samasya

**Abhi aise functions kaise rakhoge jo baad mein sahi numbers bolein?**

```text
Input         Output
2 1           5 11 3 1/2 1
11 5 2 10 3   8 22 4 1/1 3
22 8 1 1 4    15 11 6 2/2 2
15 1 6
```

Train 11 ko serial 1 aur 2 milte hain, aur train 22 ko serial 3. Minute ke hisaab se bolne ka order 1, 3, 2 hai. Minute 15 ka change train 11 ki doosri call se pehle aata hai, isliye wo call platform 6 bolti hai.

## Samasya samjho

- Saare rakhe gaye functions `planAnnouncements` ke return hone ke baad chalte hain.
- `call` aur `serial` planning ke waqt hi tay ho jaate hain.
- `platform` tay nahi hota: wo function chalte waqt padha jaata hai.

> **Note:** closure variable ko hi pakadta hai, uski value ki photo nahi leta.

## Hal tak pahuncho

### Example 1: ek train ki teen calls

Ek train minute 2 se shuru hoti hai, `gap` 4 aur teen calls. Loop minutes 2, 6 aur 10 ke functions rakhta hai, jahan `k` 0, 1 aur 2 hai. `let` ke saath loop ke har chakkar ka apna `k` hota hai, isliye wo 1, 2 aur 3 bolte hain. `var` ke saath ek hi `k` hai, jo ant mein 3 hai, aur sab 4 bolte.

**Kyun ye example?** wahi loop do alag answers deta hai, sirf `k` ke declare karne ke tareeke se.

### Brute force

Saari announcements ki list banao, minute se sort karo, aur har ek ke liye platform jaanne ko saare purane changes dhoondho. 10000 announcements aur 1000 changes par ye ek crore checks hain.

### Optimal

Yahan teen tarah ki values hain. Call number ko har chakkar mein naya variable chahiye, jo loop head ka `let` deta hai. Serial ek counter hai jo loop ke bahar rehta hai aur badalta rehta hai, isliye function banane se pehle use loop ke andar `const` mein copy karo. Platform sabse naya chahiye, isliye use copy mat karo: `train` object pakde raho aur `train.platform` rakhe gaye function ke andar padho.

## Code likho

Input padho, `planAnnouncements` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) hai aur extra space O(t) hai.

Aam galti: planning ke waqt sab kuch copy kar lena, platform bhi. Phir platform change kabhi announce nahi hota.

**Jo waisa hi rehna chahiye use copy karo, aur jo taaza chahiye use der se padho.**
