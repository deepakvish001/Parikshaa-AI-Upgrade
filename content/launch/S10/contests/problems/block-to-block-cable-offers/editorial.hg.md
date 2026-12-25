## Samasya

**Do blocks ke beech wale offers se saare villages sabse saste me jodo.**

```text
Input       Output
5 3         12
2 3 3 4 1
1 2 4 5 5
1 5 1 5 9
```

Daam 1 wala offer villages 2 se 4 ka ek group banata hai. Daam 5 wala offer villages 1, 2, 4, 5 cover karta hai, to uski sirf do cables chahiye.

## Samasya samjho

- Ek offer ek daam ki bahut saari cables hai.
- Dono blocks ke bahar ke villages ko kuch nahi hota.
- Total 32 bit se bada ho sakta hai.

> **Note:** Offer ke ek block ko apni alag cables nahi chahiye; wo doosre block ke through juda hota hai.

## Hal tak pahuncho

### Example 1: do door ke blocks

Sirf offer 1 2 4 5 3 ho to cables 1 se 4, 1 se 5 aur 2 se 4 villages 1, 2, 4, 5 ko 9 rupaye me jodti hain. Village 3 kisi block me nahi, isliye jawab -1 hai.

**Kyun ye example?** Isse dikhta hai ki blocks ke beech wale villages bahar rehte hain.

### Brute force

Har offer ki har cable likho aur daam ke hisaab se aam greedy chalao. Cables sau trillions tak ho sakti hain.

### Optimal

Kruskal cables ko saste se mehnge lete hain. Ek offer ki saari cables dono blocks ke har village ko jodti hain, to daam w par ye sab ek group ban jaate hain aur har merge w ka padta hai. Merge ke liye har block me i ko i + 1 se jodo, phir a ko c se. Ek baar judi padosi jodi judi rehti hai, isliye doosra union-find agli khuli jodi dikhata hai. Har jodi ek hi baar hoti hai.

## Code likho

Input padho, `cheapestNetwork` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:block-to-block-cable-offers-run]]

Time complexity O(q log q + (n + q) α(n)) hai aur extra space O(n + q) hai.

Aam galti: har offer ke liye poore block par chalna, ya blocks ke beech ka gap bhar dena.

**Jab edges bahut saari hon, to sirf ye poochho ki wo kaunse groups banati hain.**
