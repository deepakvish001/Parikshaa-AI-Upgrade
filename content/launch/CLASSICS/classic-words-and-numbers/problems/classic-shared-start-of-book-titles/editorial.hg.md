## Samasya

**Sabse lambi shuruaat batao jo har word me common ho.**

```text
Input     Output
3         man
mango
manna
manuals
```

`mango`, `manna` aur `manuals` `m`, `a`, `n` tak same hain. Chauthe letter par alag ho jaate hain, to answer `man` hai.

## Samasya samjho

- Har word lowercase letters se bana hai.
- Shuruaat har word me honi chahiye, sirf zyadatar me nahi.
- Pehla letter bhi alag ho to `NONE` print karo.

> **Note:** Answer hamesha pehle word ka prefix hota hai, isliye sirf uski length jaanni hai.

## Hal tak pahuncho

### Example 1: words `star`, `stop` aur `sting`

`star` se k = 4 se shuru karo. `stop` me `s`, `t` match hote hain phir nahi, to k = 2. `sting` me `s`, `t` match, phir nahi, to k 2 hi rehta hai. Answer `st`.

**Kyun ye example?** Isse dikhta hai ki k sirf ghatta hai, aur baad ka word use badha nahi sakta.

### Brute force

Pehle word ki har length, lambi pehle, lo aur saare words test karo. Hazaron letters wale pehle word me wahi comparisons baar baar hote hain.

### Optimal

Common length k rakho. Har word ke liye position 0 se tab tak chalo jab tak letters match hon aur k aur word ke andar ho. Naya k wahi count hai. Har letter ek baar dekha jaata hai, to time total length ke barabar linear hai.

## Code likho

Input padho, `commonStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shared-start-of-book-t-run]]

Time complexity O(S), S is the total length of the words hai aur extra space O(1) extra hai.

Aam galti: sirf pados wale ya sirf pehle do words compare karna, ya chhote word ke end ke aage chale jaana.

**Common prefix sirf ghat sakta hai, to ek number ghatate jao.**
