## Samasya

**Har department ka ek session aise order me lagao ki saari complaints ke khule time ka jod sabse kam ho.**

```text
Input   Output
3 3     11
2 5 1
2 1 3
2 3 1
1 2
```

Pehle sample me do complaints ko departments 1 aur 3 chahiye, isliye ye dono saath saath chalte hain. Department 2 kisi ke saath share nahi hota, aur unke bahar kahin bhi rakho to 5 leta hai.

## Samasya samjho

- Har complaint ko departments ka ek set chahiye.
- Complaint pehle session se aakhri session tak khuli rehti hai, beech ke gap bhi.
- Har department ek baar chalta hai, to choice sirf order ki hai.

> **Note:** Total lagbhag `4·10^11` tak jaata hai, to 64 bits lo.

## Hal tak pahuncho

### Example 1: ek department share karne wali do complaints

Session times 1, 2, 3 aur complaints `1 2` aur `2 3` lo. Order 1, 2, 3 me pehli 3 minute aur doosri 5 minute khuli: total 8. Order 2, 1, 3 me pehli 3 aur doosri 6: total 9. To department 2 beech me hona chahiye.

**Kyun ye example?** Share hone wala department baaki do ke beech me ho to dono complaints chhoti rehti hain.

### Brute force

Saare orders try karo. 18 departments me lagbhag `6·10^15` orders hain.

### Optimal

Jawab session dar session gino: har session apni length guna us waqt khuli complaints jodta hai. `S` ho chuke departments hain aur `x` chal raha hai. Complaint khuli nahi hai agar wo poori `S` ke andar hai, ya poori `S` aur `x` ke bahar. Ye do group kabhi overlap nahi karte. `inside[T]` un complaints ki ginti hai jinke saare departments `T` me hain, jo sum over subsets se banta hai. To open = `m - inside[S] - inside[all - S - x]`, aur `S` par DP sabse achha agla `x` chunta hai.

## Code likho

Input padho, `minOpenMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:departments-and-open-complaint-run]]

Time complexity O(m + k · 2^k) hai aur extra space O(2^k) hai.

Aam galti: session length se order lagana ya sabse sasta agla session chunna. Dono ye nahi dekhte ki kaunsi complaints lambe time tak khul jaati hain.

**Total span ke liye har step me khuli cheezein jodo; aksar wo sirf ab tak ke set par depend karta hai.**
