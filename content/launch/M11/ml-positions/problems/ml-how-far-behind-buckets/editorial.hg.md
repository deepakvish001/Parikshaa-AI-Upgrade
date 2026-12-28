## Samasya

**Har query aur key ki doori ko box number mein badlo, us box ka bias score mein jodo, aur softmax lo.**

```text
Input                  Output
1                      2 0 5 7
1 2 4 4 2 2            3 3 3 0
3 10                   0.119972 0.326117 0.537675 0.016236
0 3 4 10               0.096255 0.096255 0.096255 0.711235
0 1 -1 -2 0 0.5 0 -3
0 0 0 0
0 0 0 0
```

Seat 10 se seats 0, 3 aur 4 ki keys 10, 7 aur 6 peeche hain, sab aakhri box mein, isliye unke weights barabar hain. Seat 10 wali key ka bias 0 hai, baaki ka -2, to wahi jeetti hai.

## Samasya samjho

- Table `R` saare heads ke liye ek hi hai; sirf biases alag hain.
- Box `c` kabhi use nahi hota, kyunki doori 0 ko peeche maana jaata hai.
- Seats dohra sakti hain aur unka kram zaroori nahi.

> **Note:** Text das shabdon ka ho ya das lakh ka, table `B` ka size wahi rehta hai, kyunki aage ka sab kuch aakhri box le leta hai.

## Hal tak pahuncho

### Example 1: poore numbers wale kinaare

`e = 2`, `g = 3`, `c = 5` lo. Kinaare 6 aur 18 hain. Doori 1 box 1 hai, doori 5 ne koi kinaara paar nahi kiya: box 2. Doori 6 ek tak pahunchi: box 3. Doori 18 aur 900 bhi dono tak pahunchi: box 4.

**Kyun ye example?** Isme ek paas ki doori, ek theek kinaare par aur ek aakhri kinaare se bahut aage hai.

### Brute force

Har jode ke liye kinaare ko multiply karte jao jab tak wo doori ke paar na ho. Ye exact hai, par shabdon ke har jode par ek Python loop chalta hai.

### Optimal

Saare jodon ke offsets ek saath nikaalo. `c - e - 1` kinaare integers mein banao aur `side="right"` wale `searchsorted` se gino ki kitne `r` ke barabar ya kam hain. Aage wale boxes ko `c` se khiskao, `B[:, R]` padho, jodo, aur har row ki sabse badi value ghata kar softmax lo.

## Code likho

Input padho, `boxed_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H·n·m + n·m·log c) hai aur extra space O(H·n·m) hai.

Aam galti: `floor(log(r / e) / log(g))` lena. 243 aur 3 ke liye ye 4.999... aata hai, isliye doori ek box pehle gir jaati hai.

**Poore numbers ko poore numbers se milao, to koi kinaara nahi phisalta.**
