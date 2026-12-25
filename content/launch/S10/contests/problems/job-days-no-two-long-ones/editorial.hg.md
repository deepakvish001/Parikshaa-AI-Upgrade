## Samasya

**Job list ko R ghante tak ke dino me baantne ke tareeke gino, jahan do lambe din saath saath na hon.**

```text
Input     Output
4 3 6     5
2 2 2 3
```

H = 3 aur R = 6 ke saath 2 ghante wali do ya teen jobs ka din lamba hai. Aakhri 3 ghante ki job akela normal din ban sakti hai.

## Samasya samjho

- Din padosi jobs ka ek block hai.
- Lambe din me H se zyada ghante; theek H normal hai.
- Jawab 0 bhi ho sakta hai.

> **Note:** Agle din ko bas itna jaanna hai ki pichla din lamba tha ya nahi.

## Hal tak pahuncho

### Example 1: do lambi jobs

Jobs 5 1 5, H = 3 aur R = 5. Har 5 akela rahega, kyunki 6 R se upar hai. Din 5, 1, 5: lamba, normal, lamba. Yahi ek tareeka hai.

**Kyun ye example?** Isse dikhta hai ki beech me normal din ho to lambe din theek hain.

### Brute force

Har end ke liye peeche har start try karo. Asli limit na ho to kareeb 5 arab steps.

### Optimal

normal[i] aur long[i] pehli i jobs ke plans ginte hain, aakhri din ke type se. Normal aakhri din kisi ke bhi baad aa sakta hai; lamba sirf normal ke baad. Ghante positive hain, to H tak sum wale starts mid se i-1 hain, aur lambe starts low se mid-1. Dono pointers sirf aage badhte hain, aur dono arrays ke prefix sums se har range ek ghatao hai.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:job-days-no-two-long-ones-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: modulus jode bina do remainders ghatana.

**DP states ki chalti window matlab prefix sums ka ek ghatao.**
