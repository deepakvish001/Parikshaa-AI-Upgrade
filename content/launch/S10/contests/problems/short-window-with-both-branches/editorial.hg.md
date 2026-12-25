## Samasya

**Sabse chhota time range batao jisme `main` ke kam se kam `x` aur `feature` ke `y` commits hon.**

```text
Input       Output
4 3 2 2     3
10 3 7 20
8 15 9
```

Range 7 se 10 me dono branch ke do do commits hain aur lambai 3 hai. Isse chhota koi range nahi.

## Samasya samjho

- Log sorted nahi hai.
- Ek hi second ke saare commits gine jaate hain.
- Kisi branch me commits kam hon to jawab `-1` hai.

> **Note:** Kaafi commits ek hi second me hon to lambai 0 bhi ho sakti hai.

## Hal tak pahuncho

### Example 1: do main aur ek feature

main `2 9 11`, feature `10`, x = 2, y = 1 lo. Kram me: 2, 9, 10, 11. Time 10 par window 2 se 10 kaafi hai, lambai 8; 2 hatao to main ek hi bachta hai. Time 11 par window 9 se 11 kaafi hai, lambai 2.

**Kyun ye example?** Pehli chalne wali window sabse acchi nahi hoti.

### Brute force

main ke x commits ke har run ko feature ke y commits ke har run ke saath jodo. Ye O(n · m) hai, 400 million tak jodi.

### Optimal

Saare commits ko branch ke nishaan ke saath ek list me daalo aur time se sort karo. Daayan sira list par chalao aur window ke andar har branch gino. Jab tak dono gintiyan kaafi hain window valid hai, to lambai note karo aur sabse baayan commit hatao. Har commit ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `shortestSpan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:short-window-with-both-branche-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: `while` ki jagah `if` se chhota karna. Tab window me bekaar commits reh jaate hain.

**Pehle sort karo; phir window ke dono sire sirf aage badhte hain.**
