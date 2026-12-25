## Samasya

**Row ko mark par aise kaise kaatein ki koi khaali khaana na khoye?**

```text
Input          Output
2              3 [Ravi][12][veg]
,Ravi,12,veg   2 [A7][dal]
;A7;dal
```

`Ravi,12,veg` mein do commas hain aur teen khaane bante hain; `A7;dal` mein ek semicolon hai aur do khaane.

## Samasya samjho

- `m` marks wali row mein `m + 1` khaane hote hain, khaali wale bhi.
- `.`, `|`, `+` aur `*` regular expression ke andar khaas hain.

> **Note:** shuru ka khaali khaana `split` waise bhi rakhta hai, ant ke khaali khaane nahi.

## Hal tak pahuncho

### Example 1: blanks ke saath ek dot

Mark `.` ke saath row `k..` lo. Saadhe regular expression mein `.` har character se match karta hai, to kaam ka kuch nahi bachta. Quote karne par wo sirf do dots se match karta hai aur tukde `k`, khaali aur khaali bante hain. Limit ke bina do khaali tukde hat jaate hain; `-1` ke saath teeno khaane rehte hain.

**Kyun ye example?** ek chhoti row dono traps saath dikhati hai.

### Brute force

`charAt` se row par chalo, letters `StringBuilder` mein jodo, aur har mark par ek khaana aur aakhri character ke baad ek aur daalo. Har mark ke liye sahi hai, bas likhna lamba hai.

### Optimal

`split` apne argument ko regular expression ki tarah padhta hai. `Pattern.quote(mark)` kisi bhi mark ko aisa bana deta hai jo sirf khud se match kare. Doosra argument limit hai: default `0` par ant ki khaali Strings hata di jaati hain; negative value par har tukda rehta hai. Isliye ek line, `row.split(Pattern.quote(mark), -1)`, poora kaam karti hai, aur khaali row ek khaali tukda deti hai.

## Code likho

Input padho, `fields` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: `row.split(".")` khaali array deta hai, aur `split("|")` har do characters ke beech kaat deta hai.

**Jab har field zaroori ho to separator quote karo aur `-1` do.**
