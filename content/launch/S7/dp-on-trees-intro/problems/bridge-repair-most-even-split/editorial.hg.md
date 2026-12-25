## Samasya

**Ek pul aise band karo ki dono groups ke log jitna ho sake barabar hon.**

```text
Input       Output
5           2 1
4 1 6 3 5
1 1 2 2
```

Pul 2 ke bina ek group gaon 2, 4 aur 5 ka hai jisme 9 log hain. Baaki me 10 hain, to gap 1 hai, aur koi doosra pul isse behtar nahi.

## Samasya samjho

- Pul `i` gaon `i` ko uske parent se jodta hai, to `n - 1` pul hain, number 2 se n.
- Gap logon ko ginta hai, gaon ko nahi.
- Barabar gap par chhota pul number jeetta hai.

> **Note:** Network ek tree hai, to koi bhi pul band karne se hamesha theek do groups bante hain.

## Hal tak pahuncho

### Example 1: teen gaon ki ek line

2, 3 aur 7 logon wale gaon lo, line 1, 2, 3 me jude. Total 12 hai. Akele gaon 3 me 7 hain, to pul 3 band karne par 5 aur 7, gap 2. Gaon 2 aur 3 milkar 10 hain, to pul 2 band karne par 2 aur 10, gap 8. Pul 3 jeetta hai.

**Kyun ye example?** Sabse barabar cut line ke beech me nahi hai. Wo is par tika hai ki log kahan rehte hain.

### Brute force

Har pul band karo, kate hue gaon dhoondho, aur dono taraf jodo. Isme 100000 pulon me se har ek ke liye pura pass dohrana padta hai, karib 10 billion steps.

### Optimal

Pul i band karne par theek gaon i ka subtree alag hota hai. Gaon n se 2 tak chal kar aur har total parent me jod kar saare subtree totals nikaalo. Tab gaon 1 ka total T hai, aur pul i ka gap |T - 2 * total[i]| hai. Har pul aazmao aur best tabhi badlo jab gap strictly chhota ho.

## Code likho

Input padho, `evenBridge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bridge-repair-most-even-split-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf gaon 1 ke paas wale pul dekhna. Sabse barabar cut tree ke bahut andar ho sakta hai.

**Tree ki edge kaatne par ek subtree aur baaki hissa milta hai.**
