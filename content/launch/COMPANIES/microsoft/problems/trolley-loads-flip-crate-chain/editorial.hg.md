## Samasya

**Chain par chalo, weight se loads kaato, aur har band load ko ulta karke crates likho.**

```text
Input       Output
5 5 3       1 3 5 2 4
2 3 4 1 2
4 5 1 2 0
```

Chain 3 se shuru hoti hai: 3, 1, 4, 2, 5. Pehla load crate 1 par weight 6 ke saath band hota hai aur 1, 3 nikalta hai. Doosra crate 5 par band hota hai aur 5, 2, 4 nikalta hai.

## Samasya samjho

- `next[i]` ek link hai, to crates ka order use follow karke milta hai, numbers se nahi.
- Load usi pal band hota hai jab total `limit` ya usse zyada ho.
- Sirf band loads ulatte hain; bacha hua nahi.

> **Note:** Total 50000 million tak ja sakta hai, isliye 64 bit type chahiye.

## Hal tak pahuncho

### Example 1: exact hit aur bacha hua hissa

Chain par weights 4, 1, 3, 2, 1 lo aur limit 4. Pehla crate akela hi load band karta hai. Phir 1 aur 3 milkar theek 4 hote hain, to band hokar pehle 3 phir 1 nikalta hai. Aakhri do ka weight sirf 3 hai, to wo waise hi rehte hain.

**Kyun ye example?** Isme ek crate wala load, exact hit aur leftover teeno hain, yahi teen jagah code aksar phisalta hai.

### Brute force

Chain ko list me likho, baar baar gino ki aage ke kitne crates limit tak pahunchte hain, aur unhe kaat do. Har baar dobara jodne aur kaatne me O(n²) ya usse zyada lagta hai.

### Optimal

Ek walk kaafi hai. Har crate stack par push karo aur uska weight jodo. Total limit tak pahunche to poora stack jawab me pop karo, ulta apne aap ho jaata hai, aur total 0 karo. Chain khatam ho to jo stack me bacha hai use neeche se upar copy karo. Har crate ek baar push aur ek baar pop hota hai, to time O(n) hai.

## Code likho

Input padho, `flipLoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-loads-flip-crate-chain-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri load ko ulat dena jabki wo limit tak pahuncha hi nahi, ya `>` lagana jahan niyam limit ya usse zyada kehta hai.

**Stack group ko ulat deta hai; sawaal bas itna hai ki use khaali kab karna hai.**
