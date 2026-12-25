## Samasya

**Ek driver aur do conductors ke crew aise banao ki saajhi shuruaat ka total sabse bada ho.**

```text
Input   Output
2 4     3
ab
cd
abx
aby
ce
cf
```

Driver `ab`, `abx` aur `aby` lekar 2 points, aur `cd`, `ce` aur `cf` lekar 1 point.

## Samasya samjho

- Crew ka score teeno codes ki common shuruaat hai.
- Ek aadmi ek hi crew me kaam karta hai.
- Log bach sakte hain, aur 0 score kuch nahi jodta.

> **Note:** Score `k` wala crew apne codes ke pehle `k` trie nodes share karta hai. To total (crew, saajha node) jodon ki ginti hai.

## Hal tak pahuncho

### Example 1: do branches jinme ek-ek conductor bachta hai

Ek driver `ra`, conductors `rax` aur `rby`. Node `ra` par sirf ek conductor hai, to crew nahi. Node `r` par ek driver aur do conductors hain, to ek crew, score 1.

**Kyun ye example?** Dono conductors upar jaakar hi milte hain, jo leaves par rukne wala greedy miss karta hai.

### Brute force

Har driver ke liye do conductors chunne ka har tareeka try karo. Kuch darjan logon par hi tareeke phat jaate hain.

### Optimal

Jis node se `d` drivers aur `c` conductors guzarte hain use zyada se zyada `min(d, c // 2)` crew share kar sakte hain. Sabse gehre nodes par pehle crew banao aur bache logon ko upar bhejo: har node ki branch me crews theek is hadd tak pahunchte hain. To jawab root chhod kar saare nodes par `min(d, c // 2)` ka sum hai.

## Code likho

Input padho, `bestCrewScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bus-crews-driver-two-conductor-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: branch ke akele conductors ko phenk dena, jabki alag branches ke do upar jaakar jud sakte hain.

**Jab har node ki hadd ek saath mil sakti ho, to jawab bas hadd ka sum hai.**
