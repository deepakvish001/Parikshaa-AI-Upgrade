## Samasya

**Zyada se zyada costumes chuno taaki koi bhi chune hue doosre costume me na badal sake.**

```text
Input   Output
4 3     2
1 2     3 4
2 3
1 4
```

Costume 1 sabtak pahunchta hai. 2, 3 aur 4 me, 2 se 3 banta hai, to inme se do hi aa sakte hain, jaise 3 aur 4.

## Samasya samjho

- Rules ki chain do costumes ko jodti hai, chahe beech wale na chune hon.
- Rules kabhi cycle nahi banate.
- Koi bhi sabse bada group chalega.

> **Note:** Size jitni zaruri list bhi hai.

## Hal tak pahuncho

### Example 1: do chains jinka beech ek hai

Rules 1 se 3, 2 se 3, 3 se 4 aur 3 se 5 lo. 1 aur 2 unrelated hain, aur 4 aur 5 bhi. Baaki sab 3 se guzarta hai, to jawab me 2 costumes hain.

**Kyun ye example?** Sirf direct rules par matching karo to yahan 3 costumes aa jaate, kyunki wo nahi dekhta ki 1 se 4 tak pahunch hai.

### Brute force

Har group try karo aur har pair check karo. 200 costumes par ye khatam nahi hota.

### Optimal

Pehle wo saare pairs nikalo jahan ek costume doosra ban sakta hai. Saare costumes cover karne wali sabse kam chains, in pairs par "from" aur "to" copies ki maximum matching ko n se ghatane par milti hain, aur Dilworth theorem se wahi sabse bade group ka size hai. Group print karne ke liye Koenig se minimum vertex cover lo: bina match wali left copies se shuru karo, edges se right jao aur matched edge se wapas. Jis costume ki left copy pahunchi aur right copy nahi, wo cover ke kisi node ko nahi chhoota, to aise costumes unrelated hain aur ginti n minus matching hai.

## Code likho

Input padho, `largestGroup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:costumes-that-cannot-become-ea-run]]

Time complexity O(n · m + n^3) hai aur extra space O(n^2) hai.

Aam galti: graph ki sabse badi layer lautana, jo jawab se kaafi chhoti ho sakti hai.

**Bina relation wala sabse bada set = sabse kam chains = closure par n minus matching.**
