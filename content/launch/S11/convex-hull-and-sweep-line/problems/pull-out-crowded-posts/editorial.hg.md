## Samasya

**Zyada se zyada k posts hatao taaki bacha hua sabse paas wala joda jitna ho sake utna door ho.**

```text
Input   Output
5 2     25
0 0
0 0
5 0
10 0
10 0
```

Do double points distance 0 banate hain, to dono removals unhi par lagte hain. Bache posts 5 door hain, to jawab 25 hai.

## Samasya samjho

- Posts ek hi point par ho sakte hain, tab distance 0 hai.
- Jawab squared distance hai, isliye whole number hai.
- Zyada posts hatane se sabse chhota gap kabhi chhota nahi hota.

> **Note:** Isliye theek k removals utne hi achhe hain jitne zyada se zyada k.

## Hal tak pahuncho

### Example 1: paas-paas teen posts ki chain

Line par posts 0, 2, 3 aur 20 par, k = 1. Sabse paas wala joda 2 aur 3 hai. 2 hatane par gaps 3 aur 17 bachte hain, to value 3. 3 hatane par gaps 2 aur 18, to value 2. Jawab 9 hai, yaani 3 ka square.

**Kyun ye example?** Closest pair ke dono posts alag nateeje dete hain, to fixed choice galat hai.

### Brute force

k posts ka har set try karke bache saare jode compare karo. 10000 posts par ye kisi bhi limit se bahut aage hai.

### Optimal

Agar closest pair ke dono posts rehte hain, to value unki distance se upar nahi ja sakti. To behtar jawab ko inme se ek hatana hi padega. Pehle wala try karo, phir doosra, har baar ek removal kam, aur sabse badi closest distance rakho. k zyada se zyada 3 hai, to tree me zyada se zyada 15 nodes hain. Har node me bache posts par tez closest pair chalao, divide and conquer se ya paas ke posts rakhne wale sweep se. Ek baar sort karo aur filter karte jao.

## Code likho

Input padho, `widestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pull-out-crowded-posts-run]]

Time complexity O(2^k · n log n) hai aur extra space O(n) hai.

Aam galti: joda ka jo post pehle aaye use hi hatana, ya har node me saare jode compare karna.

**Jab ek buri jodi todni ho, to dono me se kaun jaaye is par branch karo.**
