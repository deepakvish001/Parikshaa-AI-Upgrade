## Samasya

**Training recipe ka rate aur plan naye batch size par le jao, har ginti steps mein.**

```text
Input                         Output
1                             0.400000000000 epoch=5 warm=13 drops=20,40 run=50
1000 10 0.1000 linear 1 2.5
50 1 100 2
2 4 8
```

100 ke das batches do do jud kar har epoch mein 5 steps hain. Epochs 4 aur 8 ke baad ke drops steps 20 aur 40 par aate hain, aur rate 200 / 50 guna badhta hai.

## Samasya samjho

- Rate effective batch par chalta hai, isliye jodna gina jaata hai.
- `keep` chhote batch ka faisla karta hai, chhote group ka kabhi nahi.
- Har epoch alag se round hota hai; agle mein kuch nahi jaata.

> **Note:** Linear rule maanta hai ki ek bada step kai chhote steps ka kaam kare. Ye kisi size tak hi chalta hai; uske aage root rule sambhal kar chalne wala chunaav hai.

## Hal tak pahuncho

### Example 1: 14 samples

Batch 4, join 3, `keep` 1. Batches 4, 4, 4 aur 2 hain: chaar. Pehle teen se ek step aur aakhri se ek aur: 2 steps. 1.5 epochs ka warm-up 3 steps hai, aur 5 epochs 10 steps.

**Kyun ye example?** Isme dono roundings hoti hain, aur dono ki apni wajah hai.

### Brute force

Har rounding par whole division aur phir remainder dekho. Ye utna hi tez hai, aur haath se jaanchna aasan.

### Optimal

Batches nikaalo: `keep` 1 ho to upar round, warna neeche. Steps nikaalo: hamesha upar round. Phir drops aur epochs ko har epoch ke steps se multiply karo. Shuru se ant tak poore numbers rakho, kyunki float mein `samples / batch` bahut bade set ka ek extra sample bhool jaata hai.

## Code likho

Input padho, `move_recipe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: Plan ko purane steps mein chhod dena. Tab 1000 steps ka warm-up jitne epochs hone chahiye unse kahin zyada le leta hai.

**Plan epochs mein rehta hai, program steps mein; aakhri pal mein badlo.**
