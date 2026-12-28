## Samasya

**Aisa optimiser chalao jo har gradient ko uski rows ki yaad aur columns ki yaad se shape karta hai, hazaaron rows wali table par.**

```text
Input            Output
1                2.00000000 0.80000000
1 1 1 2 1 2.25   0.72000000 0.43273107
1                0.29435081
2                1.23273107
                 1.23273107
```

Ek weight ho to dono yaadein ek hi number hain, 6.25, aur do inverse fourth roots -2 ko 2.5 se divide karte hain. Isse -0.8 milta hai, aur weight 0.8 par jaata hai.

## Samasya samjho

- Har taraf fourth root lagta hai kyunki dono taraf milkar ek square root ka kaam baantti hain.
- Epsilon ek hi baar aata hai; yaadein sirf badhti hain.
- Step ka loss step se pehle naapa jaata hai.

> **Note:** Epsilon ko zero ki taraf le jao aur step 1 dekho. Gradient U S V-transpose ho to direction U V-transpose ban jaati hai: har direction ko barabar lambai milti hai.

## Hal tak pahuncho

### Example 1: lambi table par ek step

G mein do entries 3 aur 4 hain, epsilon 11 hai. Badi yaad 11 I + G G-transpose hai, 2 by 2. Chhoti ek hi number hai, 11 + 25 = 36. Isliye baayein taraf se G / 36^(1/4) milta hai, aur daayein ki yaad bhi 36 hai: direction G / 6 = (0.5, 0.667).

**Kyun ye example?** Do rows ka kaam ek number mein ho gaya, aur 3000 rows ka bhi ho jaata.

### Brute force

Har step par m by m yaad banao aur decompose karo: m = 3000 par lagbhag 27 billion guna ek constant, wo bhi baarah baar.

### Optimal

S mein saare gradients saath saath rakho, zyada se zyada 60 columns. Rows ki yaad epsilon I + S S-transpose hai. Har power p ke liye (epsilon I + S S-transpose)^p S = S (epsilon I + S-transpose S)^p, kyunki dono taraf S ki har singular direction barabar scale hoti hai. Abhi ka gradient S ka aakhri block hai, isliye chhoti power ke aakhri n columns lo. Columns ki yaad pehle se chhoti hai.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T m (N n + n^2 T) + T (n T)^3) hai aur extra space O(m n T) hai.

Aam galti: Gradient ko pichhle step ki yaadon se shape karna. Tab pehla step sirf epsilon dekhta hai aur bahut lambi chhalaang lagata hai.

**Jab badi matrix ek patli matrix guna wahi ho, to mushkil kaam patli taraf karo.**
