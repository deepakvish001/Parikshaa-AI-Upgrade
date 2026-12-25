## Samasya

**Wo balls chuno jin par swing karna hai, taaki kul runs sabse zyada hon.**

```text
Input     Output
4         12
4 6 5 3
1 2 0 0
```

Kiran ball 1 par swing karta hai, ball 2 rest me jaati hai, aur ball 3 aur 4 par swing karta hai. Isse 4 + 5 + 3 = 12 bante hain.

## Samasya samjho

- Ball `i` par swing agli theek `rest[i]` balls band kar deta hai.
- Marzi se block karne me sirf us ball ke runs jaate hain.
- Poora plan pehli ball se pehle pata hai.

> **Note:** Har ball ka rest alag hai, isliye koi tay pattern kaam nahi karta.

## Hal tak pahuncho

### Example 1: ek badi ball banaam do chhoti

runs 8, 5, 5 aur rest 2, 0, 0 lo. Ball 3 se best 5 hai. Ball 2 se 10 hai. Ball 1 par swing se 8 aur block se 10 milta hai, to block karo.

**Kyun ye example?** Sabse badi akeli ball jawab me nahi hai, isse dikhta hai ki pehle badi value chunna galat hai.

### Brute force

Har ball par swing aur block dono try karo. Karib 2^n plan hain, 100000 balls ke liye namumkin.

### Optimal

`best[i]` ko ball `i` se end tak ke sabse zyada runs maano. Block se `best[i+1]` milta hai. Swing se `runs[i] + best[i+rest[i]+1]`, ya rest end ke paar ho to sirf `runs[i]`. Aakhri ball se pehli tak bharo. Har ball ka kaam constant hai.

## Code likho

Input padho, `maxRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:swing-and-then-block-balls-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `i + rest[i] + 1` ki jagah `i + rest[i]` par kood jaana, jisse rest ke dauran bhi swing ho jaata hai.

**Jab choice aane wale waqt ko band karti ho, to end se solve karo.**
