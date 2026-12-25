## Samasya

**Saari neeche jaane wali roads khulti aur band hoti hain; har driver ko batao ki uske poochne ke waqt `u` se `v` tak raasta khula hai ya nahi.**

```text
Input   Output
4 4 5   YES
1 2     NO
2 3     NO
1 3
3 4
2 1 4
1 4
2 1 4
1 2
2 2 3
```

Pehla driver 1, 3, 4 se jaata hai. Phir road 4 band hoti hai aur crossing 4 tak koi nahi pahunchta. Phir road 2 band hoti hai aur crossing 2 se aage raasta nahi. Isliye YES, NO, NO.

## Samasya samjho

- Badlaav baad ke saare sawaalon par lagta hai, pehle walon par nahi.
- Roads sirf bade number par jaati hain, isliye koi gol chakkar nahi hai.
- Saari calls pehle se pata hain, to unhe groups me jawab de sakte ho.

> **Note:** Har sawaal ki search lagbhag wahi search hoti hai. Yahi bekaar mehnat hatani hai.

## Hal tak pahuncho

### Example 1: ek road aur teen sawaal

Roads 1 se 2 aur 2 se 3. Sawaal 0, 1, 2 teeno 1 se 3 poochte hain, aur road 2 sawaal 1 se theek pehle band hoti hai aur sawaal 2 se theek pehle khulti hai. Uska word binary me 101 hai. Crossing 1 par 111 se shuru, crossing 2 ko 111 milta hai, crossing 3 ko 111 AND 101 = 101. To sawaal 0 aur 2 ka jawab YES hai.

**Kyun ye example?** Waqt bits ka set ban gaya, aur ek AND teeno moments check karta hai.

### Brute force

Har sawaal ki search 50000 roads tak chalti hai, 40000 sawaalon ke liye karib 2 billion steps.

### Optimal

64 sawaalon ka ek block lo. Har road ko un sawaalon ka word do jinke waqt wo khuli hai; badlaav agle sawaal se aage ke bits palat deta hai. Crossings par 1 se `n` tak ek baar chalo: `reach[b] |= reach[a] & when[road]`. Ye `m · q / 64`, yaani karib 31 million steps hai.

## Code likho

Input padho, `canDrive` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:downhill-roads-open-and-shut-run]]

Time complexity O(q + (n + m) · q / 64) hai aur extra space O(n + m + q) hai.

Aam galti: har block ko phir se saari roads khuli maankar shuru karna aur pehle ke badlaav kho dena.

**Jab searches me sirf waqt alag ho, to waqt ko bits me daal do.**
