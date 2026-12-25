## Samasya

**Ring par fires random kram me bujhti hain. Har fire ke bujhte waqt uski chain ke tel ka square lo, aur in squares ke jod ki expected value nikaalo.**

```text
Input       Output
5           499122227
1 1 1 1 1
```

Poora ring 25 deta hai. 4 fires ki line bachti hai, jo average me 25.5 deti hai. Jod 101/2 modulo `M`, `499122227` hai, kyunki 2 · 499122227 = 998244454 = `M` + 101.

## Samasya samjho

- Chain fire bujhne se theek pehle li jaati hai, isliye wo fire khud usme hai.
- Pehla number hamesha poore tel ka square hai.
- Jawab ek fraction hai, jo modulo `998244353` print hoti hai.

> **Note:** Fire `n` fire `1` ki padosi hai. Do fires ring ke dono taraf se jud sakti hain.

## Hal tak pahuncho

### Example 1: chaar fires, do aamne saamne

Chaar fires lo aur fires 1 aur 3 ko dekho. Fire 1 bujhte waqt wo ek chain me hain agar 1, 2, 3 teeno jal rahi hon (chance 1/3) ya 1, 4, 3 teeno (1/3). Dono tab hote hain jab chaaron jal rahi hon (1/4). To chance 1/3 + 1/3 − 1/4 = 5/12 hai.

**Kyun ye example?** Dono raaste overlap karte hain. Seedhi deewar wala solution unme se sirf ek dekhta hai.

### Brute force

Jalti fires ke har set ke liye expected value rakho. Ye `2^n` sets hain, karib 20 fires ke baad bahut zyada.

### Optimal

`T²` chain ke saare pairs par `a[j] · a[k]` ka jod hai. Isliye har pair ke liye chahiye ki kitni fires, expected, dono ko apni chain me dekhti hain. `i` wala `m` fires ka set `i` ke bujhte waqt poora hota hai, iska chance `1/m` hai. Agar `i`, `j` aur `k` ke beech hai, to judne ke teen raaste hain, aur har ek teen gaps me se ek chhodta hai. Koi bhi do raaste milkar saari `n` fires maangte hain, isliye `2/n` ghatao. Saare `i` par jod se harmonic sums milte hain, aur wo sirf `j` aur `k` ki doori par depend karta hai. Phir har doori ke products jodo, jo O(n²) leta hai.

## Code likho

Input padho, `expectedReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-fires-sandstorm-oil-bill-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: ring ko line maan lena, ya raaste jodkar unka overlap na ghatana.

**Random kram me, set apne member i ke jaate waqt ek bata size ke chance se poora hota hai.**
