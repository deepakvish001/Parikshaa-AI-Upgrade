## Samasya

**k stops tak ki drives aur zyada se zyada ek m stops tak ki drive se, khule stops par sabse kam fee dekar stop n pahuncho.**

```text
Input           Output
6 2 4           9
3 9 4 -1 -1 2
```

Stops 4 aur 5 band hain. Stop 1 aur 3 par 3 + 4 lagte hain, aur lambi drive band jode ko paar karke stop 6 pahunchati hai, 2 aur, total 9.

## Samasya samjho

- Normal drive 1 se `k` stops ki hai.
- Poore safar me ek drive `m` tak ja sakti hai.
- `-1` wala stop use nahi ho sakta.

> **Note:** Lambi drive zaroori nahi, to stop n par dono values compare karo.

## Hal tak pahuncho

### Example 1: ek band hissa aur sasti mandi

k 1, m 3 aur fees 2, -1, -1, 5 lo. Stop 1 bina lambi drive ke 2 ka hai. Stop 4 ke liye stop 1 se 3 ki drive chahiye, jo lambi hai: 2 + 5 = 7.

**Kyun ye example?** Isse dikhta hai ki used value unused stop se sirf lambi window ke zariye aati hai.

### Brute force

Har stop se har drive try karo aur yaad rakho ki lambi use hui ya nahi. Raaste exponential badhte hain.

### Optimal

`free[i]` aur `used[i]` rakho. `free[i]`, fee plus pichhle `k` stops ka sabse chhota `free`. `used[i]`, fee plus pichhle `k` ke sabse chhote `used` aur pichhle `m` ke sabse chhote `free` me se chhota. Windows badi ho sakti hain, to har minimum badhti values wali indexes ki queue me rakho: peeche se badi values hatao aur aage se purane index. Har index ek baar aata aur jaata hai.

## Code likho

Input padho, `cheapestDrive` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vegetable-truck-one-long-drive-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: lambi window used values se lena, jisse lambi drive baar-baar mil jaati hai.

**Ek baar wali shakti state me flag jodti hai, aur badi window minimum ki queue maangti hai.**
