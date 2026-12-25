## Samasya

**Wo tank batao jo k-wa litre deta hai aur uske baad usme kitna bachta hai.**

```text
Input   Output
3 4     1 6
9 7 8
```

Chautha litre us part ka pehla hai jo tanks ko 7 se 6 karti hai, to tank 1 deta hai.

## Samasya samjho

- Har litre se pehle sabse bhara tank dobara chuna jaata hai.
- Barabari me sabse chhota number jeetta hai.
- k 10^14 tak ho sakta hai, to ek-ek litre nahi le sakte.

> **Note:** Fuel upar se parton me jaata hai: jab tak koi tank h se upar hai, koi tank h - 1 tak nahi girta.

## Hal tak pahuncho

### Example 1: pehle ek ooncha tank

6, 4, 4 aur k = 4 lo. Tank 1 do litre dekar 4 par aata hai. Ab sab me 4 hain, to teesra litre tank 1 aur chautha tank 2 deta hai. Jawab tank 2, bache 3.

**Kyun ye example?** Isse akele tank se poori part tak ka badlaav dikhta hai.

### Brute force

k litre ek-ek karke lo. 10^14 litre me ye kabhi khatam nahi hoga.

### Optimal

Height h ke upar ke litre sum max(0, a[i] - h) hain. Sabse chhota h binary search karo jahan ye k se kam ho. Tab k-wa litre h se h - 1 wali part me hai, jise a[i] ≥ h wale tanks number ke order me dete hain. Unme se r-wa lo, jahan r = k minus h ke upar ke litre.

## Code likho

Input padho, `kthLitre` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ground-engine-drinks-fullest-t-run]]

Time complexity O(n log A), A is the largest tank hai aur extra space O(n) hai.

Aam galti: aakhri part ke tanks ko unke shuru ke size se order karna. Tab sab me h hota hai, isliye sirf number maayne rakhta hai.

**Jab hamesha sabse bada liya jaaye, to aadi parton me socho.**
