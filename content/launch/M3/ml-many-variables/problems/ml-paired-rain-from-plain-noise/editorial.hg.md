## Samasya

**Us program ko theek karo jo saade noise ko baarish ke dino mein badalta hai, towns ke beech chahiye wale covariance ke saath.**

```text
Input      Output
1          12.000000 8.000000
2 2        8.000000 7.000000
10.0 6.0
4.0 2.0
2.0 5.0
1.0 0.5
-1.0 1.0
```

Weights town 1 ke liye 2 hain, aur town 2 ke liye 1 aur 2. Din 1 par noise (1, 0.5) se 10 + 2 = 12 aur 6 + 1 + 1 = 8 milta hai.

## Samasya samjho

- `L[i, j]` town `i` mein noise `j` ka weight hai, aur `i` ke baad wale `j` ke liye 0 hai.
- `Z` ki har row ek poora din hai, isliye noise columns ke hisaab se rakha hai.
- Nakal wala gauge apna koi noise nahi jodta.

> **Note:** Kai aur weights bhi yahi covariance dete hain. Town 1 se shuru hone wala plan jawab ko ek hi banata hai.

## Hal tak pahuncho

### Example 1: ek galat aur ek sahi din

Covariance rows (1, 1) aur (1, 2), means 0. Weights 1, phir 1 aur 1 hain. Noise (1, 3) se (1, 4) aana chahiye. Starter (1 + 3, 3) = (4, 3) deta hai: town 1 ko town 2 ka noise mil gaya.

**Kyun ye example?** Chhote numbers ka ek din galti ko hazaar dino ke statistics se behtar dikhata hai.

### Brute force

Covariance ko ek ek noise se saade loops mein samjhao: sahi, par bahut dino ke liye dheema.

### Optimal

Noise column $z$ ke liye plan $x = \mu + L z$ hai. Din rows mein hon to dono taraf transpose hota hai, isliye product $Z L^\top$ hai, $Z L$ nahi. $Z L$ se covariance $L^\top L$ banta hai: kul variance wahi, par galat towns ko diya hua. $L$ banate waqt `left[0]` wo variance hai jo abhi samjhaya nahi gaya. Wo 0 ho to poora column 0 hai, aur uske root se divide karne par `nan` aata hai; us column ko chhod do.

## Code likho

Input padho, `paired_rain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^3 + n d^2) hai aur extra space O(d^2 + n d) hai.

Aam galti: Diagonal par ek chhota number jod dena. Variance ka das lakhva hissa baarish mein hazaarva hissa hai, aur ek chhat ke do gauges phir barabar nahi rehte.

**Sampler ke average jaanchne se pehle use haath se bane ek din par jaancho.**
