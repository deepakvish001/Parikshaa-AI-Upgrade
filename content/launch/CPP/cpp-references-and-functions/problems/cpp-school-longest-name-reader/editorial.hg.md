## Samasya

**Kaunsa function register ke do naamon mein se lamba wala bina copy kiye return kare?**

```text
Input               Output
3 2                 2 meenakshi
ravi meenakshi om   1 ravi
1 2
3 1
```

Pehle sawaal mein `ravi` ke 4 letters hain aur `meenakshi` ke 9, isliye position 2 wapas aati hai. Doosre mein `om` ke 2 letters hain aur `ravi` ke 4, to jawab position 1 wala `ravi` hai.

## Samasya samjho

- Position is se nikalti hai ki wapas aayi string kahan rehti hai, isliye copy `0` dikhti hai.
- Length barabar ho to hamesha pehla argument, naam `i`, aata hai.

> **Note:** lamba matlab zyada letters, dictionary mein baad wala nahi.

## Hal tak pahuncho

### Example 1: ek tie

Register `kiran` aur `pooja` lo aur `2 1` poochho. Ab `a` `pooja` hai aur `b` `kiran`. Dono 5 letters ke hain, to `b` sach mein lamba nahi hai aur function `a` return karta hai. Wapas aaya reference register ki doosri entry hi hai, isliye program `2 pooja` print karta hai. `1 2` poochhne par `1 kiran` aata.

**Kyun ye example?** jawab is par depend karta hai ki kaunsa naam pehle pass hua.

### Brute force

Return type `string` rakho aur copy de do. Print hue letters sahi hain, par string ek nayi temporary hai, isliye program use register mein nahi dhundh paata. Lambi strings baar baar copy karna bekaar kaam bhi hai.

### Optimal

`const string&` parameter caller ki string ka sirf padhne wala doosra naam hai. `const string&` return karne se unhi mein se ek naam wapas jaata hai. Yahan ye safe hai kyunki register call ke baad bhi zinda rehta hai: reference function ki kisi local cheez ko point nahi karta. `b` tabhi return karo jab `b.size() > a.size()` ho, warna `a`.

## Code likho

Input padho, `longerName` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(1) hai.

Aam galti: strings ko `>` se compare karna, jo dictionary order dekhta hai, to `zz`, `aaaaa` se jeet jaata.

**Bade object ko bina copy kiye padhna aur lautana ho to const reference lo.**
