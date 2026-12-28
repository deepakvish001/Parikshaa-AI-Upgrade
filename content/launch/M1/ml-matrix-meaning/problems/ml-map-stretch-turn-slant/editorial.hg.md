## Samasya

**Turns, stretches aur slants ko jodkar ek 2 by 2 matrix banao aur usse saare points hilao.**

```text
Input         Output
1             0.000000 -2.000000 1.000000 0.000000
2 2           0.000000 1.000000
turn 90       -8.000000 3.000000
stretch 2 1
1 0
3 4
```

Turn (1, 0) ko (0, 1) par aur (0, 1) ko (-1, 0) par bhejta hai. Stretch x ko double karta hai, isliye columns (0, 1) aur (-2, 0) hain.

## Samasya samjho

- Move ki matrix ke columns wo jagah hain jahan (1, 0) aur (0, 1) pahunchte hain.
- Har move us map par kaam karta hai jo pehle ke moves ke baad bana hai.
- Koi move na ho to identity hai, jo har point ko wahin rakhti hai.

> **Note:** Photo editors aur games yahi karte hain. Das lakh points par das moves ka kharch das chhote products aur ek bada product hai.

## Hal tak pahuncho

### Example 1: ek slant aur phir stretch

1 se slant, phir 2 aur 1 se stretch. Point (1, 1) pehle (2, 1) par aur phir (4, 1) par jaata hai. Matrix ki rows 2 2 aur 0 1 hain, aur wo bhi (1, 1) ko (4, 1) par bhejti hai. Ulte order mein point (3, 1) par rukta hai.

**Kyun ye example?** Dono orders alag jagah pahunchte hain, isliye order jawab ka hissa hai.

### Brute force

Har point ko har move se guzaro. 20000 points aur 8 moves par slow Python mein 160000 steps hain.

### Optimal

Move A ke baad point `A p` hai, move B ke baad `B (A p)`, yaani `(B A) p`. Isliye identity se shuru karo aur har nayi matrix left mein lagao. `points` ki ek row leta hua point hai, isliye sabko ek saath hilane ke liye right mein `M.T` se guna karo.

## Code likho

Input padho, `one_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + n) hai aur extra space O(n) hai.

Aam galti: Padhne ke order mein guna karna, jisse aakhri move pehle ho jaata hai. Sirf turns hon to order se farq nahi padta, isliye aisa test galti chhupa deta hai.

**Pehla move point ke sabse paas khada hota hai; har agla uske left mein jaata hai.**
