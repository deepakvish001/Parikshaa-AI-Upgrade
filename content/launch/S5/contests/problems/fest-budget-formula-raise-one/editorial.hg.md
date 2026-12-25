## Samasya

**Formula ka ek number 1 badhao jisse total sabse zyada badhe, aur badhat aur number ki position batao.**

```text
Input         Output
(4+9)*2+3*5   13 3
```

`(4+9)*2+3*5` me number 2, 13 wale bracket se guna hota hai, to usme ek aur jodne se 13 judta hai. Koi aur number itna nahi deta.

## Samasya samjho

- `+` ke andar number badhane se us sum me 1 judta hai; upar ka `*` us 1 ko doosri taraf se guna karta hai.
- Har number kam se kam 1 hai, to kisi number ka fayda total se zyada nahi hota.
- Barabari me sabse baayein wala number.

> **Note:** Number ka fayda uski apni value par depend nahi karta. Sirf is par ki har level par uske bagal me kya khada hai.

## Hal tak pahuncho

### Example 1: bracket ke andar bracket

`2*(3+4*5)` lo. Poora ek product hai, to bracket ko multiplier 2 aur number 2 ko 23 milta hai. Andar sum dono taraf 2 deta hai: 3 ko 2, aur `4*5` ko 2. To 4 ko 10 aur 5 ko 8. Jawab position 1 par 23 hai.

**Kyun ye example?** Number 5 bahar wale product me seedha nahi hai, phir bhi bahar ka 2 uske liye gina jaata hai.

### Brute force

Har number ke liye poora formula use ek bada karke dobara nikalo. Lambe formula me lagbhag 30000 numbers par ye karib 10^9 steps hai.

### Optimal

Formula ko values ke stack aur signs ke stack se padho, aur har hisse ko tree ka node rakho. Node hamesha apni dono taraf ke baad banta hai, to nodes ko ulta chalna root se neeche jaana hai. Root ko multiplier 1 do. `+` node apna multiplier dono taraf deta hai. `*` node har taraf ko multiplier guna doosri taraf ki value deta hai. Number ka multiplier hi uska fayda hai.

## Code likho

Input padho, `bestRaise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-budget-formula-raise-one-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf number ke paas wali term dekhna aur uske aas paas ke brackets bhool jaana.

**Har leaf se ek hi sawaal poochna ho to ek baar upar evaluate karo aur ek baar neeche jawab bhejo.**
