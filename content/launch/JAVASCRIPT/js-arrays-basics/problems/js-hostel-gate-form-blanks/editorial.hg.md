## Samasya

**Aisi row ko kaise kholen jo chhoti ho sakti hai ya jisme khali jagah ho?**

```text
Input                  Output
2                      meena 214 19 1 trunk
4 meena 214 19 trunk   sonu 100 21 0
1 sonu
```

Poori row apni values rakhti hai aur ek bag dikhati hai. Sirf name wali row ko room `100`, hour `21` aur zero bags milte hain.

## Samasya samjho

- Khali matlab `undefined`, aur chhoti row mein wahi jagah gayab hoti hain.
- `0` ek value hai, khali nahi.

> **Note:** khali jagah apni jagah rehti hai, isliye baad ki values khisakti nahi.

## Hal tak pahuncho

### Example 1: beech mein khali jagah wali row

`["tara", undefined, 0, "bat", "kit"]` lo. Pehle naam ko `tara` milta hai. Doosra `undefined` hai, to `room` `100` leta hai. Teesra `0` hai, asli value, to `hour` `0`. Rest element `bat` aur `kit` ikattha karta hai.

**Kyun ye example?** isme ek khali jagah aur ek zero hai, jinse alag bartaav karna hai.

### Brute force

`row.length` check karo aur teeno jagah ko `undefined` se compare karo, phir baaki items loop mein push karo. Ek idea ke liye bahut lines.

### Optimal

`const [name = "guest", room = 100, hour = 21, ...bags] = row` sab kar deta hai. Default sirf `undefined` par lagta hai, aur rest element hamesha array hota hai, kuch na bache to khali.

## Code likho

Input padho, `readEntry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: `hour || 21` likhna, jo aadhi raat ko raat ke nau baje bana deta hai.

**Default sirf `undefined` ke liye hain.**
