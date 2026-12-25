## Samasya

**Register ki rows ek baar token se aur ek baar line number se kaise nikalein?**

```text
Input               Output
1                   Asha Ravi Meena
4 9 2 2 3 4         Ravi Meena
token,name,amount   45
9,Asha,60
4,Ravi,45
2,Meena,50
7,Dev,30
```

Register token 9 se shuru hota hai, isliye token wala sawaal lines 1 se 3 leta hai. Line wala sawaal lines 2 aur 3 leta hai, aur aakhri jawab token 4 ke saamne wala amount hai.

## Samasya samjho

- Index mein tokens hain, jo labels hain.
- Line numbers 1 se shuru hote hain aur positions hain.
- Dono ranges apne dono sire shaamil karti hain.

> **Note:** token line number jaisa dikh sakta hai aur phir bhi kahin aur baitha ho sakta hai.

## Hal tak pahuncho

### Example 1: teen wala register

Upar se neeche tokens 3, 1, 2 hain. Token se 3 se 1 tak poochhne par pehli do rows milti hain, kyunki label 3 sabse upar hai aur label 1 uske baad. Lines 2 se 3 maangne par tokens 1 aur 2 wali rows milti hain. Token 2 ka amount aakhri line par hai.

**Kyun ye example?** yahan har number token bhi hai aur line bhi, aur upar wali row par dono alag hain.

### Brute force

Tokens scan karke `a`, `b` aur `x` ki lines dhoondho, phir rows par loop chala kar har range ke andar wali rakho. Ye sahi aur linear hai, par dhoondhna aur 1 se ginna haath se likhna padta hai.

### Optimal

`df.loc[a:b, "name"]` label se chunta hai: `a` label wali row se shuru hokar `b` label wali row tak jaata hai aur use shaamil karta hai, chahe tokens sorted na hon. `df["name"].iloc[p - 1:q]` position se chunta hai: positions 0 se shuru hoti hain, isliye line `p` position `p - 1` hai, aur end `q` chhoot jaata hai, jisse line `q` aakhri li gayi line banti hai. Ek cell `df.loc[x, "amount"]` hai.

## Code likho

Input padho, `look_up` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono slices ko ek jaisa samajhna. `iloc[p:q]` likhne se line `p` kho jaati hai, aur tokens ko positions bana kar `iloc` lagane se `b` wali row kho jaati hai.

**loc labels ki bhasha bolta hai aur end rakhta hai; iloc positions ki aur end chhod deta hai.**
