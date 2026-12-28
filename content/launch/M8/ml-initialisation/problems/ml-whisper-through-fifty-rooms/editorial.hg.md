## Samasya

**Sirf widths, weights ke variance aur activations se batao ki bahut deep network mein signal aur gradient kitne loud hain.**

```text
Input               Output
2                   -1.00000000 -1.00000000 -1.19897000 0.00000000
2                   1.00000000 1.00000000 0.00000000 0.00000000
10 5 2
0.100000 0.004000
RR
1
5 3
20.000000
N
```

Case 1 mein signal ka mean square 1 hai, phir 0.01. 0.01 ka root 0.1 hai, aur uska logarithm -1.

## Samasya samjho

- Aage wali loudness `z` ki hai, layer ke apne ReLU se pehle.
- Layer `L` par gradient diya hua hai: loudness 0.
- Chaar numbers hain: ant, sabse dheemi jagah, gradient ka ant aur uski sabse loud jagah.

> **Note:** Aage jaate waqt andar aane wali width ginti hai, peeche aate waqt bahar jaane wali. Widths badalti hon to koi ek variance dono ko sthir nahi rakhta. Isiliye Xavier dono ka average leta hai.

## Hal tak pahuncho

### Example 1: bina ReLU ki teen layers

Widths 4, 4, 4, 4 aur variances 0.25, 0.025, 2.5. Factors 1, 0.1 aur 10 hain. Mean squares 1, 0.1 aur 1 hain, isliye loudness 0, -0.5 aur 0 hai. Sabse dheemi -0.5 hai.

**Kyun ye example?** Ant theek dikhta hai jabki beech mein signal dheema tha.

### Brute force

Har layer ke factors shuru se exact fractions mein multiply karo. Har layer ke saath numbers lambe hote jaate hain, aur 50,000 layers kabhi khatam nahi hongi.

### Optimal

Logs lo. Har layer ek number jodti hai, isliye left se running sum har aage wali value deta hai. Right se running sum gradient deta hai. Sums ko aadha karo, kyunki root logarithm ko aadha karta hai.

## Code likho

Input padho, `whisper` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: Pehle multiply karna aur ant mein log lena. Kuch sau layers ke baad product 0 ya infinity ho jaata hai.

**Socho multiply mein, computer mein jodo.**
