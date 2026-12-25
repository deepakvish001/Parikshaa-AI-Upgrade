## Samasya

**Bill mein item kaise jodein ki uski jagah ke aage kabhi na likha jaaye?**

```text
Input        Output
12 4         1
rice         1
dal          0
toothpaste   1
oil          [rice+dal+oil]
             safe
```

`cap = 12` par bill `rice+dal` tak badhta hai. `toothpaste` ko gyarah aur characters chahiye, wo mana ho jaata hai, jabki `oil` ko chaar chahiye aur line theek bhar jaati hai.

## Samasya samjho

- `cap` bill ke characters ginta hai; end mark ek byte alag hai.
- `+` ek character leta hai, pehle item se pehle nahi lagta.

> **Note:** mana hone ke baad bill waisa hi hai jaise call hui hi na ho.

## Hal tak pahuncho

### Example 1: separator faisla karta hai

`cap = 7` aur items `atta`, `ghee` lo. Pehle se bill `atta` banta hai, length 4. `ghee` ke liye nayi length 4 + 1 + 4 = 9 hai, 7 se zyada, to kuch nahi likha jaata. Item `ko` hota to length 7 hoti aur wo fit ho jaata.

**Kyun ye example?** jod mein `+` chhod do to aisa faisla badal jaata hai.

### Brute force

Spare array mein naya bill banao, naapo, aur chhota ho to wapas copy karo. Sahi hai, par har item ke liye poora bill dobara copy hota hai.

### Optimal

`'\0'` tak chal kar used length gino, aur item bhi isi tarah. Kuch bhi likhne se pehle `used + sep + len > cap` check karo. Phir zaroorat ho to `+` likho aur `len + 1` characters copy karo, taaki end mark saath aaye. `200` characters tak ke bill par ye bahut tez hai.

## Code likho

Input padho, `addItem` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * cap) hai aur extra space O(1) hai.

Aam galti: item ka jitna hissa fit ho utna copy kar dena, jisse bill par aadha naam reh jaata hai.

**Pehle poori nayi length check karo, phir likho.**
