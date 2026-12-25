## Samasya

**Wo dibba batao jo seedhe sabse zyada dibbe rakhta hai.**

```text
Input          Output
((()())(()))   1 2
```

Dibba 1, dibbe 2 aur 5 rakhta hai, aur dibba 2, dibbe 3 aur 4. Dono ke paas 2 hain, aur dibbe 1 ka number chhota hai.

## Samasya samjho

- Dibbon ke number unke `(` ke kram se hain.
- Sirf seedhe andar wale dibbe gine jaate hain.
- Kai dibbe sabse bahar ho sakte hain.

> **Note:** String ek likha hua forest hai: brackets ki har jodi ek node hai.

## Hal tak pahuncho

### Example 1: teen bachchon wala chhota dibba

`(()()())` padho. Pehla bracket dibba 1 kholta hai. Agle teen dibbe tab khulte hain jab dibba 1 top par hai, aur turant band hote hain. Dibba 1, 3 rakhta hai.

**Kyun ye example?** Isse dikhta hai ki dibba band karne par wahi parent phir top par aata hai.

### Brute force

Har opening bracket se uske end tak scan karo aur ek level andar ke dibbe gino. Bahut gehre log me ye quadratic ho jaata hai.

### Optimal

String ko left se right padho, khule dibbon ke stack ke saath. `(` par agar stack khali nahi, to top dibbe ka counter ek badhao. Phir agla dibba banao aur push karo. `)` par pop karo. Aakhir me dibbon ko number ke kram me dekho aur strictly bada counter rakho. Isse tie par chhota number milta hai. Poora kaam ek pass hai.

## Code likho

Input padho, `busiestBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-box-with-most-inside-run]]

Time complexity O(length) hai aur extra space O(length) hai.

Aam galti: naye dibbe ko saare khule dibbon me jodna, jisse andar ke dibbe bhi gine jaate hain.

**Bracket string me stack ka top hi parent hota hai.**
