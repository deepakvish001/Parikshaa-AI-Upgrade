## Samasya

**Har row se theek ek daam lekar k-va sabse chhota jod nikaalo.**

```text
Input   Output
3 3 3   10
1 3 8
2 4 9
5 6 7
```

Jod 8, 9, 10 se shuru hote hain, to teesre sabse saste hamper ka daam 10 hai.

## Samasya samjho

- Har row sorted hai, to har jagah dibba 1 sabse sasta hamper hai.
- Hampers dibbon se gine jaate hain, to barabar daam dohraate hain.
- Hampers 100 ki power 100 tak ho sakte hain, par k zyada se zyada 5000 hai.

> **Note:** Jo adhoora jod k sabse saston me nahi hai wo k saste hampers ka hissa kabhi nahi ban sakta, kyunki usse behtar k jod isi tarah poore kiye ja sakte hain.

## Hal tak pahuncho

### Example 1: do stalls, kai barabari

Rows 1 1 4 aur 2 3 3 lo, k = 3. Pehle stall ke baad jod 1, 1, 4 hain. Doosri row ke saath merge karne par 3, 3, 4 aur aage aata hai. Teesra 4 hai, aur usse pehle do hampers ka daam 3 hai.

**Kyun ye example?** Barabar values ko apni apni jagah milni chahiye, jo set kho deta.

### Brute force

Har hamper banao aur sort karo. 10 stalls aur 10 dibbon par hi 10000000000 hampers ho jaate hain.

### Optimal

Zyada se zyada k jodon ki sorted list rakho, shuru me sirf 0. Har row ke liye har rakha jod plus row ek sorted list hai. Har ek ka pehla min-heap me daalo, k values tak pop karo, aur har pop ke baad usi list ka agla daalo. Pop hui values nayi list hain.

## Code likho

Input padho, `kthHamper` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-kth-cheapest-festival-run]]

Time complexity O(r · (k + c) · log k) hai aur extra space O(k + r · c) hai.

Aam galti: sabse saste hamper se ek baar me ek hi stall badalna do ya zyada stall badalne wale hampers chhod deta hai. Sirf c jod rakhna ya barabar jod hataana bhi galat jagah deta hai.

**Jab sirf pehle k nateeje chahiye, to har step ko k tak kaat do.**
