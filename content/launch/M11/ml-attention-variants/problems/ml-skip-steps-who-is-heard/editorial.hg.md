## Samasya

**Nikaalo ki saari layers ke baad aakhri token ke vector mein har input token kitna hai.**

```text
Input   Output
2       4
4 2     25.00000000 25.00000000 25.00000000 25.00000000
2 2     2
1 2     0.00000000 50.00000000 0.00000000 0.00000000 50.00000000
5 1
2
3
```

Upar wali layer ke do aadhe hisse neeche wali mein chaar chauthai ban jaate hain, isliye chaaron tokens barabar sunai dete hain.

## Samasya samjho

- Layers jo bhi hon, hisson ka sum 100 hai.
- Jis token ke paas sunne ki jagah kam hon, wo har ek ko zyada deta hai.
- Pahunch ke andar wale token ko bhi kuch nahi mil sakta.

> **Note:** 2 seats aur gaps 1, 2, 4, 8 ho to chaar layers 16 tokens sunti hain. Chaaron mein gap 1 ho to sirf 5.

## Hal tak pahuncho

### Example 1: chhe tokens, do layers

Layer 0 mein 3 seats aur gap 1 hai, layer 1 mein 2 seats aur gap 3. Upar se token 5, tokens 5 aur 2 ko 50 deta hai. Layer 0 mein token 5 apna hissa 5, 4, 3 mein baantta hai aur token 2 apna 2, 1, 0 mein. Chhe mein se har ek ko 16.67 percent milta hai.

**Kyun ye example?** Paas ke kadam wali layer wo khaali jagah bharti hai jo lambe kadam wali layer chhodti hai.

### Brute force

Har layer ko n guna n table likho aur sabko multiply karo. 5000 tokens par ek product mein 125 billion multiplications hain, aur ek table 200 MB ki hai.

### Optimal

Us product ki sirf aakhri row chahiye. Aakhri token par 1 se shuru karo aur upar wali layer se neeche jao. Token `i` apne hisse ko apni jagahon ki ginti `min(k, i // g + 1)` se divide karta hai, aur wo tukda har jagah mein jodta hai. Arrays mein ek seat ek khiska hua sum hai, isliye saara kaam `L * n * seats` jod hai.

## Code likho

Input padho, `who_is_heard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L * n * seats) hai aur extra space O(n) hai.

Aam galti: Pehle layer 0 se guzarna. Text ki shuruaat se door kram se farq nahi padta, isliye galti tab tak chhupi rehti hai jab tak koi jagah token 0 se pehle na gire.

**Jab ek hi output chahiye, to ek vector ulta le jao aur tables banao hi mat.**
