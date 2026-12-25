## Samasya

**Batao ki address good hai ya nahi, aur agar hai to uska `@` aur aakhri `.` kahan hai.**

```text
Input            Output
3                ravi office in
ravi@office.in   NO
ravi.office.in   meena mess com
meena@mess.com
```

`ravi@office.in` mein ek `@` index 4 par hai aur aakhri dot `office` ke baad. Doosre address mein `@` nahi hai, isliye `NO` print hota hai.

## Samasya samjho

- Dono functions string ke andar ka pointer lautate hain, ya character na ho to `NULL`.
- `@` se pehle wala dot ginti mein nahi aata.

> **Note:** pointer use karne se pehle `NULL` check karo.

## Hal tak pahuncho

### Example 1: do dots wala domain

`om@lab.co.in` lo. `@` ke liye `strchr` aur `strrchr` dono index 2 par point karte hain, to `@` ek hi hai, aur usse pehle do characters hain. `.` ke liye `strrchr` index 9 par point karta hai. Beech ka domain `lab.co` hai aur ending `in`, dono khaali nahi, isliye function 2 aur 9 rakh kar 1 lautata hai.

**Kyun ye example?** yahan pehla dot aur aakhri dot alag hain, aur sahi ending sirf aakhri wale se milti hai.

### Brute force

Characters par loop chalao, `@` gino aur aakhri dot ki jagah yaad rakho. Chalta hai, par code zyada hai aur ek se chookne ki jagah bhi zyada.

### Optimal

`@` ko `strchr` se dhoondho. Agar wo nahi hai, pehla character hai, ya `strrchr` wale se alag hai, to 0 lautao. Phir aakhri dot `@` se aage dhoondho, `strrchr(a, '.')` se, taaki user wale hisse ke dots dikhein hi nahi. Jo dot `@` ke turant baad ya bilkul ant mein ho use reject karo. Index matlab pointer minus `s`.

## Code likho

Input padho, `split_address` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * 60) hai aur extra space O(1) hai.

Aam galti: dot ke liye `strchr` lagana, jo `lab.co.in` ko `lab` ke baad kaat deta hai.

**Pehli jagah `strchr`, aakhri jagah `strrchr`, aur dono `NULL` de sakte hain.**
