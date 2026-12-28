## Samasya

**Har ghise akshar ke liye network ke andaaze ke hisaab se ek step pehle ke code ke chances nikaalo, aur ye ki wo sach se kitne door hain.**

```text
Input                        Output
1                            0.083333 0.083333 0.833333 0.115525
blank 3 2 3                  0.000000 1.000000 0.000000 0.000000
0.5000 0.2000                0.500000 0.500000 0.000000 0.693147
2 0 2 0.0000 0.0000 5.0000
2 1 1 3.0000 0.0000 0.0000
1 0 2 0.0000 0.0000 0.0000
```

Step 1 mein khaali hona step 2 se paanch guna zyada sambhav hai, isse 5/6 milta hai; baaki un do aksharon mein bant-ta hai jo mumkin hain.

## Samasya samjho

- `t` 1 se ginta hai, isliye akshar ka aakhri step `betas[t - 1]` leta hai.
- $t = 1$ par ek step peeche saaf akshar hi hai, aur loss $-\log \pi_{c_0}$ hai.
- Khaali jagah apne akshar ke baare mein kuch nahi batati; jo akshar bacha hai wo sab bata deta hai.

> **Note:** Blank kind hi un language models ka idea hai jo chhupe shabd kisi bhi kram mein bharte hain.

## Hal tak pahuncho

### Example 1: mix ghisna, do codes

Dono steps 0.5 chance se chot karte hain. Saaf 0, ghisa 1. Step 1 ke baad chances 0.75 aur 0.25 hain. Aakhri step mein 1 tak ka chance 0 se 0.25 aur 1 se 0.75 hai. Dono products 0.1875 hain, isliye ek step pehle wo 0 ya 1 tha, dono ka chance 1/2.

**Kyun ye example?** Beeta hua kal saaf akshar ki taraf kheenchta hai aur aaj ghise ki taraf; yahan dono barabar hain.

### Brute force

Har akshar aur har saaf code ke liye chances phir se aage chalao. Ye wahi products hazaaron baar dohrata hai.

### Optimal

Step tables ko ek baar guna karo aur har running product rakho, 0 steps ke liye identity. Akshar $k$ ke liye $t - 1$ steps ki table lo, guna aakhri step ka ghise code wala column; $j$ par sum isse divide karta hai aur ye bhi batata hai ki kaunse saaf codes mumkin hain. Baaki ke scores minus infinity karo, phir logs jodo aur sabse bada term bahar nikaal kar unhe milao.

## Code likho

Input padho, `step_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T K^3 + n K^2) hai aur extra space O(T K^2 + n K^2) hai.

Aam galti: Pehle softmax aur baad mein kaatna. Agar namumkin code ke paas lagbhag saara weight ho, to 0 baata 0 bachta hai.

**Pehle namumkin ko hatao, phir bharosa baanto.**
