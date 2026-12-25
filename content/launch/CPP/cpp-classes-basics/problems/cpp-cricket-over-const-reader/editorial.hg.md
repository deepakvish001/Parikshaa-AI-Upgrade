## Samasya

**Kaunsi class over record karti hai aur aise sawaalon ka jawab deti hai jo kuch nahi badalte?**

```text
Input   Output
2 4     1 4 1 -
1 1 4   1 0 0 -
2 1     1 4 1 -
1 2 0   1 0 0 -
2 2
```

Over 1 mein ek chauka hai, isliye ek boundary dikhti hai. Over 2 mein ek dot ball hai: runs nahi, par chhe balls bhi nahi, isliye maiden nahi.

## Samasya samjho

- `2 i` sirf padhta hai; do baar poochne par wahi line aati hai.
- Saatvi ball na ginti badalti hai na total.

> **Note:** maiden ko poora over chahiye, sirf zero runs nahi.

## Hal tak pahuncho

### Example 1: adhoora shaant over

Over ko teen dot balls milti hain. Wo 3 balls aur 0 runs dikhata hai, to `maiden` false hai. Teen aur dot balls se 6 balls aur 0 runs, ab true hai. Uske baad ka chhakka ignore hota hai.

**Kyun ye example?** wahi total, balls ki ginti ke hisaab se alag jawab deta hai.

### Brute force

Har ball vector mein rakho aur har sawaal par loop chalao. Over mein sirf chhe balls hain to sasta hai, par ginne wala code baar baar likhna padta hai.

### Optimal

Ball ginti, total aur boundary ginti private members rakho. Sirf `bowl` unhe badalta hai, aur chhe par ruk jaata hai. Baaki chaar methods `const` hain; is shabd ke bina `report` function, jiske paas `const Over&` hai, compile hi nahi hota.

## Code likho

Ek `Over` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: `total == 0` ko maiden kehna, jo bina ball wale over ke liye bhi true hai.

**Jo method sirf padhta hai use `const` likho.**
