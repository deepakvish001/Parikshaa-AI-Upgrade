## Samasya

**Talab 1 ka sabse chhota aur sabse bada final number nikalo, ya batao ki koi tareeka nahi.**

```text
Input   Output
4       0 4
4 0 9
0 2 3
2 1 5
2 1 1
1 2
1 3
3 4
```

Talab 2 talab 1 se kam se kam 2 batakh leta hai, aur talab 3 usse dono taraf len den kar sakta hai.

## Samasya samjho

- `a[i]` talab `i` ki akeli supply hai: aayi hui batakh aage nahi udti.
- Har naali ka sirf net flow matter karta hai.
- Final number `a` plus aane wali minus jaane wali hai.

> **Note:** Ek naali par dono taraf batakh bhejna kabhi kaam nahi aata.

## Hal tak pahuncho

### Example 1: teen ki chain

Talab 1, 2, 3 ek line me. Talab 3 me 3 batakh hain aur use khaali hona hai, to wo 3 talab 2 ko bhejta hai. Talab 2 ke paas 0 thi, to wo aage kuch nahi bhej sakta, aur talab 1 ko kuch nahi milta.

**Kyun ye example?** Ye ise us paani se alag karta hai jo kitni bhi door beh sakta hai.

### Brute force

Har naali ka har flow try karo. 20000 naaliyon par flows ek billion tak jaate hain.

### Optimal

Talab 1 par root karo. f wo net number hai jo talab upar bhejta hai; possible f ek interval hai, kyunki niyam convex hain. Children ke intervals se kam se kam aur zyada se zyada aane wali aur jaane wali batakh lo. Talab fail hai agar kam se kam bahar a se zyada ho, ya kam se kam andar high se zyada. Sabse chhota f a + leastIn - min(a, mostOut) - high hai. Sabse bada a - leastOut + min(0, mostIn - low) hai, kyunki upar sirf talab ki apni batakh ja sakti hai. Root par f 0 hai, usse range milta hai.

## Code likho

Input padho, `pondRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:duck-ponds-one-dawn-flight-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aayi hui batakh ko dobara udne dena.

**Tree par possible edge flows ka set upar pass karo.**
