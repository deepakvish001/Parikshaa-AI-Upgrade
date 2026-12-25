## Samasya

**Kaunsi subclass Student ka kaam dohraye bina meals aur room jodti hai?**

```text
Input               Output
2 5                 om room 12 | 970
day asha 1000       asha | 1050
hostel om 1000 12   2020
eat 2 3
levy 50
pay 2 200
show 2
show 1
```

Om ki fee aam fee hai, 1000 aur 50, upar se 40 wale 3 meals. 200 dene ke baad us par 970 hai. Asha aam student hai aur us par 1050.

## Samasya samjho

- `levy` student banne ke baad bhi badal sakti hai, isliye fee poochhne par hi nikalni chahiye.
- `due` inherit hota hai aur `this.fee()` call karta hai, jo hosteller ke liye hosteller ka `fee` hai.

> **Note:** payments wala field `Student` ka private hai; uski kabhi zarurat nahi.

## Hal tak pahuncho

### Example 1: ek hosteller aur baad mein levy

200 tuition wala hosteller 2 meals khata hai: fee 280. School levy 20 badhata hai: hosteller mein kuch badle bina fee 300 ho jaati hai. 100 dene ke baad `due()` 200 hai.

**Kyun ye example?** isse dikhta hai ki parent wala hissa `super.fee()` se har baar taaza nikalta hai.

### Brute force

Doosri class shuru se likho, apne naam, tuition, payments aur fee rule ki copy ke saath. Phir `Student` ka har badlav haath se copy karna padega.

### Optimal

`class Hosteller extends Student` se subclass ko `pay` aur `due` turant mil jaate hain. Constructor naam aur tuition `super` ko deta hai aur phir room rakhta hai. `fee` aur `card` override hote hain: dono `super` se parent ka hissa lete hain aur apna jodte hain. `due` `this.fee()` call karta hai, isliye nayi fee apne aap aa jaati hai.

## Code likho

Ek `Hosteller` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: `super.fee()` ki jagah `this.tuition` use karna, jisse levy chhoot jaati hai.

**Parent se uska hissa maango aur sirf naya jodo.**
