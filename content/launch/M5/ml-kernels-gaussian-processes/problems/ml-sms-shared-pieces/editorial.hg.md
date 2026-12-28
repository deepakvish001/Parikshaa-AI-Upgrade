## Samasya

**Messages ke har jode ke liye unke `k` characters wale tukdon ki ginti compare karo, aise scale karke ki length ka asar na ho.**

```text
Input   Output
1       1.000000 0.816497 0.000000
3 2     0.816497 1.000000 0.000000
ok ok   0.000000 0.000000 0.000000
ok
k
```

`ok ok` aur `ok` mein tukda `ok` same hai, 2 gune 1, aur 2 / √6 = 0.816497 hai. Message `k` mein length 2 ka koi tukda nahi hai.

## Samasya samjho

- Overlap wale tukde sab ginte hain: `aaaa` mein `aa` teen baar hai.
- Space aur capital letters bhi baaki characters jaise hi hain.
- Diagonal 1 sirf un messages ka hai jinme kam se kam `k` characters hain.

> **Note:** Scale kiya hua number counts ki do rows ke beech ke angle ka cosine hai, isliye wo 0 aur 1 ke beech rehta hai.

## Hal tak pahuncho

### Example 1: do chhote words

k = 2, `baba` aur `aba` lo. `baba` ke tukde ba, ab, ba hain: ginti ba 2, ab 1. `aba` ke tukde ab, ba hain: 1 aur 1. Kachchi value 2 + 1 = 3 hai. Apni values 5 aur 2 hain, isliye likeness 3 / √10 = 0.948683 hai.

**Kyun ye example?** Ek tukda repeat hota hai, isliye use ek baar ginne par 1 aata aur farq chhup jaata.

### Brute force

Ek message ka har tukda doosre ke har tukde se compare karo. 300 characters ke 150 messages par ye lagbhag 2 billion comparisons hain.

### Optimal

Dictionary se har alag tukde ko column number do aur ek table mein gino, har message ki ek row. Is table ka apne transpose se product saari kachchi values ek saath deta hai. Uske diagonal ke roots rows ki lengths hain. Zero length ki jagah 1 rakho: wo row poori zero hai, aur waisi hi rehti hai.

## Code likho

Input padho, `message_likeness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 P) for P different pieces hai aur extra space O(n P) hai.

Aam galti: Diagonal ko haath se 1 kar dena, ya bahut chhote message ke liye zero se divide karna, jisse nan print hota hai.

**Har text ko counts mein badlo, phir texts ka comparison ek matrix product ban jaata hai.**
