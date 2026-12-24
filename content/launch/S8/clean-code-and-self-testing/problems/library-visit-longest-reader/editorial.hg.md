## Samasya

**Library me sabse zyada minute bitane wala member batao.**

```text
Input    Output
4 60     3 40
I 10 5
I 20 3
I 30 5
O 40 5
```

Member 5, 10 se 40 tak andar hai, yaani 30 minute. Member 3, 20 par aata hai aur jaata nahi, to 60 minus 20 yaani 40. Member 3 jeetta hai.

## Samasya samjho

- Andar rehte hue doosra `I` entry time nahi badalta.
- Bahar rehte hue `O` kuch nahi karta.
- Khuli visits `close` par khatam hoti hain.

> **Note:** Ek member kai baar aa sakta hai, isliye times jodne hain, sirf ek nahi rakhna.

## Hal tak pahuncho

### Example 1: do visits aur ek galti

Closing 50 maano. Member 1, 0 par aata hai, 10 par jaata hai, 20 par phir aata hai, aur 25 wala `I` ignore hota hai. Exit nahi hai, to doosri visit 50 minus 20, yaani 30. Total 40 hai.

**Kyun ye example?** Isme dohri entry aur khuli visit dono aa jaati hain.

### Brute force

Har id ke liye poora register dobara padho. 100000 alag ids par ye 10^10 steps hai.

### Optimal

Andar wale members ke entry times ka map aur totals ka map rakho. `I` par time tabhi likho jab member andar na ho. `O` par andar na ho to chhod do; warna antar jodo aur entry hatao. Aakhir me bache logon ke `close - entry` jodo, aur pehle bada total, phir chhota id dekho. Best ko `0 0` se shuru karo, taaki 0 minute wale use na badlein.

## Code likho

Input padho, `longestReader` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-visit-longest-reader-run]]

Time complexity O(n) on average hai aur extra space O(n) hai.

Aam galti: jo member bahar gaye hi nahi, unhe bhool jaana.

**Kharab lines pehle nipta do aur main raaste par jaldi lautao.**
