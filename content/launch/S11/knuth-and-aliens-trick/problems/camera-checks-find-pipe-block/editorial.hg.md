## Samasya

**Aisa search plan banao jiska weighted kharcha sabse kam ho aur jo kabhi h se zyada sawaal na pooche.**

```text
Input      Output
4 2        26
10 1 1 1
```

Do sawaal zyada se zyada 4 joints ko alag kar sakte hain, to 4 joints me har jawab kaam aata hai. Har joint par 2 lagte hain, bill 26 hai.

## Samasya samjho

- `w[i]` batata hai joint `i` kitni baar blocked mila. `0` wale joint ko bhi baaki se alag pehchaanna padta hai.
- Limit worst case par hai, average par nahi.
- Ek joint ho to bill `0` hai.

> **Note:** Limit ke bina bhaari joint ko bahut chhota raasta milta hai aur baaki ko bahut lamba. Limit ye rokti hai.

## Hal tak pahuncho

### Example 1: ghatte counts wale chhe joints

Counts 100, 50, 20, 5, 2, 1 lo. Limit dheeli ho to plan pehle joint 1 alag karta hai, phir joint 2, aur aise 5 sawaal gehra ho jaata hai. `h = 3` me kuch halke joints ko saath rakhna padta hai, to joint 1 sabse upar akela nahi reh sakta.

**Kyun ye example?** Isse dikhta hai ki depth limit sach me best plan badal deti hai.

### Brute force

Har block aur har limit ke liye har pehla sawaal try karo. 600 joints par ye sainkdon million steps hain.

### Optimal

Block i..j ka pehla sawaal use kisi k par todta hai. Block ka har joint us sawaal ka 1 deta hai, to block ka total jodo. Dono hisse ek kam sawaal se hal hote hain. To pehle 1 sawaal ki table banao, phir 2 ki, h tak. Table d me `2^d` se lamba block namumkin hai. Ek table ke andar i..j ka best k, i..j-1 aur i+1..j ke best k ke beech hota hai, to har table O(n^2) leti hai.

## Code likho

Input padho, `leastChecks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camera-checks-find-pipe-block-run]]

Time complexity O(h n^2) hai aur extra space O(n^2) hai.

Aam galti: limit ke bina hal karke baad me sirf ye check karna ki joints ki ginti fit hoti hai.

**Depth limit ek dimension jodti hai, aur split ki seemayein har layer me phir bhi kaam karti hain.**
