## Samasya

**Ek extra token ko attention se saari tiles padhne do, aur uska apna weight, tiles par map aur mila hua output return karo.**

```text
Input         Output
1             0.090031 5.794875
1 2 2 1       0.731059 0.268941
1 0
0 1 1 1
0 0 0 1 1 0
1 0
0 1
10 0
```

Class token ke scores 0, 2 aur 1 hain, isliye pehli tile ko sabse zyada weight milta hai, par output zyadatar doosri tile ki value 20 se aata hai.

## Samasya samjho

- Class token tokens ki aur position table ki row 0 hai.
- Pehle softmax mein `N + 1` entries hain, map mein sirf `N`.
- `d` keys ki chaudai hai; `D` token ki chaudai hai.

> **Note:** Yahan sirf class token ki row chahiye. 10000 tiles ki poori table mein 100 million numbers hote, lagbhag 800 MB.

## Hal tak pahuncho

### Example 1: khud mein magan token

Class token ka score 1000 lo aur teen tiles ke 3, 3, 4. Floating point mein class ka weight 1 hai aur tile weights theek 0. Map ke liye sirf 3, 3, 4 lo: 4 ghatao, exp lo, 0.368, 0.368, 1 milta hai. Inka jod 1.736 hai, isliye map 0.212, 0.212, 0.576 hai.

**Kyun ye example?** Yahan tile weights ko unke jod se bhaag dena 0 bata 0 hota.

### Brute force

Har row aur uski key aur value ke har number par loop chalao. Sahi hai, par 10000 tiles par Python mein dheema.

### Optimal

Pehle tokens rakho aur positions jodo. Row 0 ki query lo aur ek matrix product aur query ke saath ek product se saare scores nikalo. exp se pehle sabse bada score ghatao, taaki sabse badi entry 1 ho. Map mein neeche wala common jod kat jaata hai, isliye map tile scores ka softmax hai jisme unka apna sabse bada score ghata hai. Use rows aur columns ka shape do.

## Code likho

Input padho, `read_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N D d) hai aur extra space O(N d) hai.

Aam galti: Bane banaye weights se map lena. Jab class token lagbhag sirf khud ko dekhta hai, tab tiles ki jaankari pehle hi kho chuki hoti hai.

**Kisi row ko chhodna ho to softmax se pehle chhodo, baad mein kabhi nahi.**
