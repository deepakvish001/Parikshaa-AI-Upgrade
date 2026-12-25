## Samasya

**Deewar ke neeche rehne wali aur har teele se bachne wali east aur north walks gino.**

```text
Input   Output
3 2 1   1
2 1
```

Deewar ke neeche (0, 0) se (3, 2) tak 5 walks hain. Teele (2, 1) tak 2 walks pahunchti hain, har ek ke aage 2 raaste, to 4 walks gayi aur 1 bachi.

## Samasya samjho

- Deewar sirf y ≤ x wale points allow karti hai.
- Teele 1500 se zyada nahi.
- Plot 100000 chauda ho sakta hai, table ke liye bahut bada.

> **Note:** Gate ya kuen par teela ho to bina alag code ke 0 aata hai.

## Hal tak pahuncho

### Example 1: ek teele wala chhota square

n = m = 2 aur teela (1, 0) par lo. Har walk ko pehle east kadam se (1, 0) jaana padta hai, kyunki gate se north deewar paar karta hai. To jawab 0 hai.

**Kyun ye example?** Deewar aur ek teela milkar har walk band kar dete hain.

### Brute force

Saare points par table bharo. 100000 side wale square me deewar ke neeche karib 5 billion points hain.

### Optimal

a se b tak d kadam aur dy north kadam wali walk deewar paar karti hai agar line y = x + 1 tak pahunche. Us line me start ko mirror karo: kharab walks C(d, b.y - a.x - 1) hain. Teelon ko sort karo aur kuan aakhir me rakho. Har point ke liye gate se saari achhi walks lo aur har pehle wale teele ki first-hit ginti guna wahan se achhi walks ghatao. Har kharab walk ek hi baar, apne pehle teele par, hat-ti hai.

## Code likho

Input padho, `countWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stair-walk-past-anthills-below-run]]

Time complexity O(n + k^2) hai aur extra space O(n + k) hai.

Aam galti: deewar wala formula sirf gate se lagana. Do teelon ke beech bhi deewar khadi hai.

**Walks ko unke pehle teele se gino, aur points ke beech sahi ginti lagao.**
