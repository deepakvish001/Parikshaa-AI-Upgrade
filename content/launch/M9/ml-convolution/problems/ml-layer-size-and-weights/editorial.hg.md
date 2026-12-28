## Samasya

**Layer ki settings se uske output ka size aur seekhe jaane wale numbers ki ginti nikaalo, ya batao ki aisi layer ho hi nahi sakti.**

```text
Input                           Output
3                               16 36 368
3 8 32 40 5 3 2 1 2 0 1 2 1 1   impossible
6 4 7 7 3 3 1 1 0 0 1 1 3 0     impossible
6 9 7 7 3 3 1 1 0 0 4 1 3 0
```

Pehle case mein rows ke paas 31 khaali jagah hain aur stride 2 hai, isliye pehli ke baad 15 aur positions aati hain: 16. 8 outputs mein har ek ke 3 · 15 weights aur ek bias hai, kul 368.

## Samasya samjho

- Padding dono taraf judti hai, isliye do baar ginti hai.
- Rows aur columns ek hi formula se alag alag nikalte hain.
- Image ka size output ka size badalta hai, weights ki ginti kabhi nahi.

> **Note:** Isi aakhri baat ki wajah se ye layers itni chhoti hoti hain: har position par wahi weights kaam aate hain.

## Hal tak pahuncho

### Example 1: ek side haath se

Side 12, kernel 4, pad 1, dilation 2, stride 3. Padded side mein 14 jagah hain. Kernel 2 · 3 + 1 = 7 tak pahunchta hai. Khaali jagah 14 - 7 = 7 hai. 7 mein 3 ke do stride aate hain, isliye 3 positions hain, aur 1 jagah bach jaati hai.

**Kyun ye example?** Yahan chaaron settings jawab badalti hain, aur bachi hui jagah rounding dikhati hai.

### Brute force

Kernel ko side par chalakar gino, phir channels ke saare jodon ke weights jodo. Dono taraf 4096 channels hon to ek case mein 16 million jode hain.

### Optimal

Pehli position kernel ki pahunch jitni jagah leti hai. Jo bacha wo khaali jagah hai, `n + 2 * p - d * (k - 1) - 1`. Wo negative ho to kuch nahi aata. Warna uske andar ka har stride ek aur position deta hai. Output ka ek channel `c_in / groups` channels padhta hai, har ek ke `kh * kw` weights; `c_out` se multiply karo aur `c_out` bias jodo.

## Code likho

Input padho, `layer_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Size ko division ke baad hi check karna. Khaali jagah -1 ho aur stride 3, to zero ki taraf round hokar 0 ban jaata hai, aur namumkin layer ko size 1 mil jaata hai.

**Khaali jagah, poore strides, plus ek; aur weights channels ke jodon ke hote hain, jagahon ke nahi.**
