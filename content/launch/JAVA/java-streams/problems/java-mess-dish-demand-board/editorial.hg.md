## Samasya

**Jo dishes kam se kam `k` baar aayi hain unki list do, sabse zyada demand wali pehle.**

```text
Input                         Output
6 1                           dal 3
dal roti dal dal roti kheer   roti 2
                              kheer 1
```

`dal` ke teen tokens hain, `roti` ke do aur `kheer` ka ek. `k` `1` hai, isliye teeno dikhti hain, sabse bade count se neeche ki taraf.

## Samasya samjho

- Ek token ek dish ki ek serving hai, isliye same naam baar baar aata hai.
- Board pehle count se order hota hai; naam sirf barabar count mein dekha jaata hai.
- Jis dish ke theek `k` tokens hain wo board par aati hai.

> **Note:** stream yahan jo map banati hai wo koi kaam ka order nahi deta, isliye order tumhare sort se aana chahiye.

## Hal tak pahuncho

### Example 1: upar hi tie

`tea bun tea bun jam` lo aur `k` = `2`. Grouping se `tea` 2, `bun` 2 aur `jam` 1 milta hai. Filter `jam` ko hata deta hai. Baaki do ka count barabar hai, to naam decide karta hai: `bun`, `tea` se pehle aata hai.

**Kyun ye example?** isme filter aur tie rule dono kaam karte hain.

### Brute force

Har alag dish lo aur saare tokens dobara chalkar use gino. 60000 alag naam hon to arbon comparisons ho jaate hain.

### Optimal

`Collectors.groupingBy` same naamon ko saath rakhta hai, aur downstream collector `Collectors.counting()` har group ka sirf size `Long` mein rakhta hai. Ek pass mein poori table ban jaati hai. Phir `entrySet()` ki stream lo, `k` se filter karo, aise comparator se sort karo jo pehle count ghatte hue aur phir key dekhe, aur har entry ki line banao. List khaali ho to `none` return karo.

## Code likho

Input padho, `dishBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + d log d) hai aur extra space O(d) hai.

Aam galti: poore comparator par `reversed()` laga dena, jisse naam bhi ulte ho jaate hain.

**Ek hi collector mein group aur count karo, phir order khud tay karo.**
