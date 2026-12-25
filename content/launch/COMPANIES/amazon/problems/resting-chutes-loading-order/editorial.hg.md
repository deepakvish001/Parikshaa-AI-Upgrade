## Samasya

**Loader ko simulate karo aur aakhri minute aur chutes ka kram batao.**

```text
Input     Output
2 1       5
3 9 8 7   1 2 1 1
1 2
```

Chute 1 lagataar do minute use nahi ho sakti, isliye loader badalta hai, aur ek baar rukta hai.

## Samasya samjho

- Chute ka sirf aage wala parcel liya ja sakta hai, chahe peeche behtar parcel ho.
- `c` ke aaram ka matlab ek chute ke do takes me kam se kam `c + 1` minute ka gap.
- Jawab `5·10^13` ke aas paas ho sakta hai.

> **Note:** Saare parcels ko priority se lagana jawab nahi hai, kyunki parcel kamzor parcel ke peeche chhupa ho sakta hai.

## Hal tak pahuncho

### Example 1: ek minute aaram wali do chutes

Chutes `4 4` aur `6`, `c = 1` lo. Minute 1 par chute 2 se 6. Minute 2 par chute 1 se 4. Minute 3 par wait, kyunki chute 1 aaram me hai aur chute 2 khaali. Minute 4 par aakhri 4.

**Kyun ye example?** Isme parcels bache hone par bhi wait hota hai.

### Brute force

Minute-minute chalo aur saari chutes dekho. `c = 10^9` par sirf minutes hi bahut zyada hain.

### Optimal

Taiyaar chutes ke fronts ka heap rakho, priority aur phir chute number se. Take ke baad chute ko ready minute ke saath queue me daalo. Saare aaram barabar hain, to queue pehle se sorted rehti hai. Har take se pehle taiyaar chutes heap me laao. Heap khaali ho to queue ke aage wale minute par kood jao.

## Code likho

Input padho, `loadingOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:resting-chutes-loading-order-run]]

Time complexity O(n log q), n is the number of parcels hai aur extra space O(n + q) hai.

Aam galti: saare parcels ek saath heap me daal dena. Front ke peeche wala parcel abhi nahi liya ja sakta.

**Barabar cooldown me saadi queue cheezein kram se lautati hai, aur clock khaali time kood sakti hai.**
