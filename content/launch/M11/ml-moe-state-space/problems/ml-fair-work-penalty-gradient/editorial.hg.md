## Samasya

**Naapo ki router kaam kitna asamaan baantta hai, aur nikaalo ki har score kaise hile taaki baantna behtar ho.**

```text
Input       Output
1           1.231058579
3 2 1       0.250000000 -0.250000000
1 1 0       0.196611933 -0.196611933
0.00 0.00   0.000000000 0.000000000
1.00 0.00
0.00 5.00
```

Dono asli sawaal tutor 0 ke gine jaate hain, isliye uske score ki slope dono rows mein positive hai aur tutor 1 ki wahi minus ke saath.

## Samasya samjho

- Bharti wali rows na vote deti hain, na chance, na gradient, aur $N$ mein nahi hain.
- `real` 0 aur 1 ka mask hai, har row ki ek value, isliye chances ke saath uski shape (n, 1) chahiye.
- Gradient ki har row ka jod 0 hota hai, jaldi jaanchne ka achha tareeka.

> **Note:** Chances aur hisse bilkul barabar hon to penalty weight ke barabar hoti hai. Ye router ke liye ek dhakka hai, galtiyon ka naap nahi.

## Hal tak pahuncho

### Example 1: do sawaal, do tutor

Weight 1 aur scores (1, 0) aur (1, 0). Tutor 0 dono jeetta hai, isliye f = (1, 0). Dono rows mein uska chance 0.731059 hai, isliye L = 2 x 0.731059 = 1.462117. Uske score ki slope 2 / 2 x 0.731059 x (1 - 0.731059) = 0.196612 hai. Ab doosri row ko (0, 1) karo: f = (0.5, 0.5), L = 1, aur har slope 0 hai.

**Kyun ye example?** Isse dikhta hai ki ginti barabar hote hi dhakka khatam ho jaata hai, chahe akeli rows barabar na hon.

### Brute force

Har score ke liye uski row ke saare chances dekho aur unki slopes jodo. n x E scores mein se har ek par E steps lagte hain, sab Python mein.

### Optimal

Ek row pakdo. Score $e$ se $p_j$ ki slope $p_j(1 - p_j)$ hai jab j hi e hai, warna $-p_j p_e$. f ke weight ke saath jodne par ye $p_e (f_e - \sum_j f_j p_j)$ banta hai. Andar ka jod har row ka ek number hai, `p @ f`. Weight x E / N se scale karo. Softmax ke liye pehle row ka sabse bada score ghatao.

## Code likho

Input padho, `fair_work` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n E) hai aur extra space O(n E) hai.

Aam galti: Sirf $p_e(1 - p_e) f_e$ wala term rakhna. Tab jis tutor ke paas koi sawaal nahi, wo kabhi upar nahi aata.

**Softmax mein har score poori row ko hilata hai, isliye har hisse ko row ke average se milao.**
