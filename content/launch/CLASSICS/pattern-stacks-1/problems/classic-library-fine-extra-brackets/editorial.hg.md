## Samasya

**Batao ki kya koi bracket pair sirf ek letter ya sirf ek aur bracket wala hissa pakde hue hai.**

```text
Input       Output
((a+b))*c   yes
```

`((a+b))*c` me andar wale pair me `+` hai, to wo apna kaam karta hai. Bahar wale pair me sirf wahi andar wala pair hai, isliye jawab yes hai.

## Samasya samjho

- Useless pair ke seedha andar koi operator nahi hota.
- Chhote pair ke andar ka operator us chhote pair ka hai, bahar wale ka nahi.
- Sample ka `*` har bracket ke bahar hai, to wo kisi pair ka nahi.

> **Note:** Hum sirf statement ki do shapes dekhte hain. `a+(b*c)` jaisa pair zaruri maana jaata hai.

## Hal tak pahuncho

### Example 1: do pair ek ke baad ek

`(a+b)*((c))` lo. Pehla `(` ek flag kholta hai, `+` use set karta hai, aur `)` ko wo set milta hai. Phir do brackets do flags kholte hain. Letter `c` kuch set nahi karta. Agle `)` ko flag abhi bhi unset milta hai, to yes ke saath ruk jaate hain.

**Kyun ye example?** Pehla pair sahi hai aur gadbad baad me hai, to pehle pair ke baad ruk nahi sakte.

### Brute force

Koi sabse andar wala pair lo, usme operator dhoondo, aur poore pair ki jagah ek letter rakho. Ye dohrao. Har round line ko scan aur copy karta hai, to 100000 characters aur hazaaron pairs par arabon steps lagte hain.

### Optimal

Line ko left se right ek baar padho. `(` par false flag push karo. Operator aaye to top wala flag set karo, agar koi hai. `)` par flag pop karo. Agar wo false hai, to pair ka apna operator nahi tha, jawab yes. Agar line aise hi khatam ho jaye, jawab no. Letters par kuch karna hi nahi hai.

## Code likho

Input padho, `uselessPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-fine-extra-bra-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: text me sirf `((` aur `))` dhoondna. `((a+b)*(c+d))` me dono dikhte hain, phir bhi har pair zaruri hai.

**Bracket pair ki jagah tabhi banti hai jab uska apna operator ho.**
