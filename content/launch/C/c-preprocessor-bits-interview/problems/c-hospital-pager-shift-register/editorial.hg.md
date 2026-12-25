## Samasya

**Jab ek jaisi bytes ke runs ek ek karke chalane ke liye bahut lambe hon, to pager program kya print karta hai?**

```text
Input   Output
2       01010100 1
1 3     02020201 2
2 3
```

Teen bytes 1 se `00010101` banta hai, low byte pehle print hokar `01010100`. Count 3 par high byte 0 hai aur low byte odd, to test `0 ^ 1` hai, jo nonzero hai.

## Samasya samjho

- `uint32_t` mein `reg << 8` sabse purani byte gira deta hai.
- Condition `HIGH ^ (LOW & 1)` hai, xor ka sabse neeche wala bit nahi.

> **Note:** `count` static local hai, isliye ek input line se doosri tak chalta rehta hai.

## Hal tak pahuncho

### Example 1: ek lamba run

Naye pager ko byte 6 das baar do. Chaar bytes ke baad register 06060606 hai aur wahi rehta hai. Test tab 6 xor 0 hai, jo nonzero hai. Counts 6 aur 9 chauthi call ke baad aate hain, to band formula wala hissa 2 jodta hai.

**Kyun ye example?** ye badalne wali thodi calls ko ek jaisi bahut saari calls se alag karta hai.

### Brute force

Har byte ke liye `receive` call karo. Ek arab bytes ke runs ke saath ye kabhi khatam nahi hota.

### Optimal

Ek run mein zyada se zyada chaar calls theek waise chalao, jisse register `b` se bhar jaata hai. Baaki calls mein register aur isliye condition wahi rehti hai. Condition sach ho to judne wale alarms `(count, count + rest]` ke 3 ke multiples hain, yaani `(count + rest) / 3 - count / 3`. Phir `count` mein `rest` jodo.

## Code likho

Input padho, `receive_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: man hi man `MIX` par bracket laga lena, ya `count` kahan khada hai dekhe bina run ki lambai ko 3 se baantna.

**Jo hissa badalna band kar de use chalao mat, gin lo.**
