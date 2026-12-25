## Samasya

**Ring par boond ke cup 0 me girne tak ka expected time nikaalo.**

```text
Input     Output
5 2       4
1 1 1 1
1 1 1 1
1 1 1 1
1 1 1 1
```

Barabar weights aur 5 cups ho to har jump 1/4 probability se chhed me girta hai, to average 4 hai.

## Samasya samjho

- Weights us cup ke hain jise boond chhodti hai.
- Cup 0 ke upar se jump allowed hai aur usse chalna khatam nahi hota.
- Jawab ek fraction hai, jo prime ke modulo print hota hai.

> **Note:** `v` se divide karna safe hai, kyonki har weight 1 aur 100 ke beech hai.

## Hal tak pahuncho

### Example 1: sabse chhoti ring, n = 3, saare weights 1

Cup 1 se chaar jumps cups 2, 0, 2, 0 me jaate hain. To E1 = 1 + E2/2, aur isi tarah E2 = 1 + E1/2. Dono 2 hain.

**Kyun ye example?** Do alag jumps ek hi cup me jaate hain, aur dono times ring se jude hain.

### Brute force

Poori matrix par Gauss elimination me karib n³ steps lagte hain. 50000 cups ke liye ye namumkin hai.

### Optimal

Cup `i` ki equation cups i-2 se i+2 ko jodti hai. Use aakhri ke liye solve karo, to pehle ke chaar se E(i+2) milta hai. E(0) = 0 aur teen letters se shuru karo: x = E(1), y = E(2), z = E(n-1), jo E(-1) bhi hai. Har time ko a·x + b·y + c·z + e ki tarah likho aur ek chakkar lagao. Ant me E(n-1) ko z, E(n) ko 0 aur E(n+1) ko x hona hai. Ye teen equations solve karo, phir x, y, z ko cup `s` ke form me rakho.

## Code likho

Input padho, `expectedSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mercury-drop-on-cup-ring-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ring ko chhed par kaat dena. Cup 1 aur cup n-1 ke beech ke jumps uske upar se jaate hain, to seedha band galat hai.

**Kuch letters equations ki ring ko ek hi chakkar bana dete hain.**
