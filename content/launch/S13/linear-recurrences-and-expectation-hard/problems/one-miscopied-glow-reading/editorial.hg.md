## Samasya

**Ek list order zyada se zyada k ke linear niyam par chalni chahiye; uski ek galat entry dhoondo.**

```text
Input                              Output
2                                  9 55
1 2 3 5 8 13 21 34 50 89 144 233
```

Pehla half 1, 2, 3, 5, 8, 13 niyam 1 1 deta hai. Nauvin reading 21 + 34 = 55 honi chahiye.

## Samasya samjho

- Sirf seema `k` di hai, order ya weights nahi.
- Aakhri weight 0 nahi hai, to list ulti taraf se bhi padhi ja sakti hai.
- Zyada se zyada ek entry galat hai, to ek half hamesha saaf hai.

> **Note:** Do alag jawab zyada se zyada do jagah alag honge. Unke beech kahin lagataar 2k jagah barabar hain, aur isse dono lists barabar ho jaati hain.

## Hal tak pahuncho

### Example 1: k = 1 aur readings 1, -2, 4, 8, 16, 32

Pehli teen readings niyam "-2 guna" par fit hain. Phir 4 · (-2) = -8, 8 nahi hai. -8 likhne ke baad agli, 16, fit hoti hai, par 32 nahi. Do misfits: pehla half saaf nahi. Ulti taraf niyam "1/2 guna" hai, aur akela misfit -2 hai, jo 2 hona chahiye.

**Kyun ye example?** Pehle half ki galat entry kisi doosre chhote niyam jaisi dikh sakti hai.

### Brute force

Saari 6k jagah par ek ek linear system solve karna k = 1000 ke liye 10^12 steps se kahin zyada hai.

### Optimal

Pehli 3k readings par Berlekamp-Massey chalao. Niyam me zyada se zyada k weights hon aur aakhri 0 na ho, to doosre half me uske saath chalo, pehla misfit theek karo, aur aage badho. Zyada se zyada ek misfit ho to jawab mil gaya. Warna galat entry pehle half me hai: list ulti karo aur yahi karo.

## Code likho

Input padho, `findMistake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-miscopied-glow-reading-run]]

Time complexity O(k²) hai aur extra space O(k) hai.

Aam galti: aisa niyam maan lena jiska aakhri weight 0 hai. Shuruaat ke paas ki galat entry tab starting values me chhup jaati hai.

**Ek saaf taraf se seekha niyam doosri taraf ko check karta hai.**
