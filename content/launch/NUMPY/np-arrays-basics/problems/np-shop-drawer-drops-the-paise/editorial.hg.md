## Samasya

**`float64` amounts ke array ko paise chhod kar poore rupaye mein kaise badlein aur jodein?**

```text
Input              Output
1                  12 5 -3
3                  14
12.00 5.25 -3.00
```

Sirf `5.25` mein paise hain. Wo 5 banta hai, aur 12 + 5 - 3 se 14 milta hai.

## Samasya samjho

- Jodne se pehle har entry ke paise hat jaate hain.
- "Paise chhodna" number ko zero ki taraf le jaata hai, plus aur minus dono entries mein.

> **Note:** total kate hue values se banta hai, asli amounts se nahi.

## Hal tak pahuncho

### Example 1: paise jo jud jaate hain

`2.75`, `2.75` aur `-1.25` lo. Cast se `2`, `2` aur `-1` bante hain, to total 3 hai. Pehle asli amounts jodo to 4.25 aata hai, aur use kaato to 4, jo khaata book mein nahi hai.

**Kyun ye example?** ye dikhata hai ki cast aur jodne ka order answer badal deta hai.

### Brute force

Amounts par loop chalao, har ek ko `math.trunc` se kaato, aur total jodte jao. Ye O(n) hai aur in sizes par theek hai, par ek baar mein ek hi Python number chalata hai.

### Optimal

Array ka ek hi dtype hota hai. `astype` tumhare maange dtype ka naya array banata hai aur purane ko waisa hi chhodta hai. `float64` se `int64` jaate waqt point ke baad wala hissa seedha kat jaata hai, yaani value zero ki taraf jaati hai. Khaata book ka niyam yahi hai. Phir naye array par `sum` chalao, aur result ko `int` se Python integer banao.

## Code likho

Input padho, `drop_paise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `np.floor` ya `np.rint` lagana. `floor` -7.75 ko -8 banata hai, aur `rint` 7.75 ko 8.

**Integer cast zero ki taraf kaatta hai; har item alag katna ho to pehle cast karo.**
