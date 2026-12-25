## Samasya

**Har K ke liye kam se kam K chambers wale sabse zyada paid areas, aur phir sabse bada mouth area nikalo.**

```text
Input       Output
6           5 1
1 1 2 2 3   2 1
            1 3
            0 6
            0 6
            0 6
```

K = 3 ke liye sirf 2-4-5 kaafi bada hai, to chambers 1, 3 aur 6 mouth area me rehte hain.

## Samasya samjho

- Mouth area kabhi paid nahi hota, chahe bada ho.
- K badhne par mouth area chhota hokar phir bada ho sakta hai.

> **Note:** Ek K ke liye tree me upar aao aur bina area wale chambers saath rakho. K hote hi area band karo. Rukne se fayda nahi: baad me band hua area upar ke chambers ke liye zyada nahi chhodta.

## Hal tak pahuncho

### Example 1: 7 ki line

K = 3 ke liye areas 3 aur 6 chambers ke baad band hote hain, to 2 teams aur 1 chamber bachta hai. K = 2 ke liye 2, 4 aur 6 ke baad: 3 teams aur phir 1.

**Kyun ye example?** K = 3 sirf 7 / 3 baar band karta hai.

### Brute force

Har K ke liye ek pass me n² = 3.6 · 10^9 steps lagte hain.

### Optimal

Saare K ek saath sambhalo. Jis chamber ke hisse me S chambers hain, wahan K > S ke paas S hi hote hain, to sirf K ≤ S ko cells chahiye. Sabse bade child ka array le lo. Baaki children cell-cell karke jodo: kul O(n log n). Side hisse ke size se bade K me poora side hissa judta hai: ye ek common shift hai. Har K shift ki ek jaani hui value par band hota hai, to use us value ki list me daalo. Agar side hisse ne use der karayi hai, to use baad wali list me daalo.

## Code likho

Input padho, `surveyAreas` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:survey-areas-for-every-size-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: K ki range bhar dena kyonki uske dono siron par teams barabar hain. Beech me mouth area alag hota hai.

**Events gino, unke beech ke steps nahi.**
