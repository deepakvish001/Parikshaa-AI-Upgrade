## Samasya

**Wo har pipe batao jise band karne par baaki network ek walk me pipe dar pipe cover ho jaye.**

```text
Input   Output
5 5     3
1 2     2 3 5
2 3
3 1
3 4
4 5
```

Do pipe ki poonchh wale triangle me pipes 2, 3 aur 5 band karne par baaki juda rehta hai aur theek do joints odd hote hain.

## Samasya samjho

- Joint odd tab hai jab us par pipe ke ends ki ginti odd ho.
- Loop apne joint me do ends jodta hai, to use band karne se parity nahi badalti.
- Bina pipe wale joints se koi farak nahi.

> **Note:** Saare pipes par ek walk tabhi hota hai jab pipes jude hon aur zyada se zyada do joints odd hon.

## Hal tak pahuncho

### Example 1: ek diagonal wala square

Square 1-2-3-4-1 aur pipe 1-3 lo. Joints 1 aur 3 odd hain. 1-3 band karo to kuch odd nahi, to chalega. 1-2 band karo: joint 1 even aur joint 2 odd ho jaata hai, do odd joints aur baaki juda hua, to ye bhi chalega. Yahan har pipe chalta hai.

**Kyun ye example?** Isse dikhta hai ki band pipe ke sirf do ends badalte hain.

### Brute force

Har pipe band karo, degrees dobara gino aur network me search karo. Ye lagbhag `m` guna `n + m` steps hain, yaani billions.

### Optimal

Odd joints ek baar gino. `u-v` band karne se har end ke liye ginti plus ya minus ek hoti hai. Connectivity ke liye ek depth-first search se hisse aur bridges nikaalo. Ek hi hissa ho to pipe theek hai agar wo bridge nahi, ya uske ek end ki degree 1 hai. Do hisse hon to wo apne hisse ka akela pipe hona chahiye. Zyada hisse hon to kuch nahi chalta.

## Code likho

Input padho, `cappablePipes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-test-stand-pipe-to-cap-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Saare bridges ko reject karna, ya do hisson wale network ko bhool jaana.

**Ek edge hatane wale sawal me dekho ki edge local kya badalta hai aur global kya.**
