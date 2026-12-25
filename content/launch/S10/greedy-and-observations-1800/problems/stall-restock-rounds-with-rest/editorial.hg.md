## Samasya

**Sabse kam rounds batao jab ek stall ko lagataar do baar maal nahi mil sakta.**

```text
Input     Output
4 3       6
3 3 3 3
```

Chaar stalls ko 3-3 crates chahiye. 5 rounds me sabko rounds 1, 3 aur 5 chahiye hote, aur ek round me sirf 3 aate hain, to jawab 6 hai.

## Samasya samjho

- Ek round me zyada se zyada `k` alag stalls.
- Do padosi rounds me stall ko zyada se zyada ek crate.
- Rounds adhe khali reh sakte hain.

> **Note:** Do seedhi hadein hamesha kaafi nahi hoti.

## Hal tak pahuncho

### Example 1: total faisla karta hai

`k = 2` aur zarurat 2, 2, 2, 2, 2 lo. Total 10 hai, to kam se kam 5 rounds. Sabse badi zarurat 2 hai, to us taraf se sirf 3. Paanch rounds chalte hain.

**Kyun ye example?** Isse dikhta hai ki koi bhi hadd badi ho sakti hai.

### Brute force

Har stall ki bachi zarurat par round-dar-round search karo. Ye exponential badhta hai, to sirf bahut chhote input ke liye hai.

### Optimal

Maano `M` sabse badi zarurat hai. Akela wo stall `2M - 1` rounds leta hai, aur total `ceil(sum / k)`. Bade ko `T` kaho. `T = 2M - 1` ho to size `M` wale har stall ko rounds 1, 3, 5 aur aage lena padta hai, aur round 1 me sirf `k` aate hain. To aise `k` se zyada stalls ho to `T + 1`. Warna `T` kaafi hai: `k` rows banao, har row me pehle odd phir even rounds likho, aur stalls ko bade se shuru karke is list me bina gap bharo. Kisi stall ko do padosi rounds ya ek round me do jagah nahi milti.

## Code likho

Input padho, `fewestRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stall-restock-rounds-with-rest-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf do hadein lautana, ya total se rounds pehle hi zyada hone par bhi 1 jodna.

**Hadein likhne ke baad, jahan wo tight hain wahan brute se test karo.**
