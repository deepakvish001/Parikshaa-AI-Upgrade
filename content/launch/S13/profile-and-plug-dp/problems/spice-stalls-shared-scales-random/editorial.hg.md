## Samasya

**Padosi traders ke sabse zyada pairs ki expected ginti nikaalo.**

```text
Input    Output
2 2      748683266
100 50
100 50
```

Left wale do traders hamesha ek pair banate hain. Chaar barabar cases me se ek me right wale dono aate hain aur doosra banate hain, isliye mean `5 / 4` hai.

## Samasya samjho

- Trader zyada se zyada ek pair me hai, aur pair ke liye common side chahiye.
- Clerk pehle poora market dekhta hai, isliye pairs hamesha best hote hain.
- Alag jagahon ke chances guna hote hain.

> **Note:** Humein maximum ka mean chahiye. Wo means ka maximum nahi hai.

## Hal tak pahuncho

### Example 1: teen jagahon ki ek row

Maan lo teeno traders aate hain. Pehle ke baad best 0 pairs hai aur wo cost 0 par free reh sakta hai. Doosre ke baad best 1 pair hai, aur doosre ko free rakhne ki cost 1 hai. Teesra trader doosre ke saath tabhi pair bana sakta hai jab hum ye 1 dein, isliye best 1 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki list kya batati hai: ek free trader ki keemat.

### Brute force

Saare markets lo aur har ek ki best pairing nikaalo. Markets `2^600` hain.

### Optimal

Pata market ke liye border DP border ki jagahon ke har set ke liye sabse zyada pairs rakhta hai jab is set ke traders abhi free hain. Har number ko best ke muqable cost ki tarah likho. Costs chhoti hain, aur 6 columns ke liye sirf karib 900 alag lists hain. Pehle ye sab banao, apne do moves ke saath: trader aata hai ya nahi. Doosra DP har list ka chance rakhta hai. Best number khud state me nahi hai: jab koi move use 1 se badhata hai, us move ka chance jawab me jodo.

## Code likho

Input padho, `expectedPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-stalls-shared-scales-ran-run]]

Time complexity O(c · S · 2^c + r · c · S), S ≤ 1000 different lists hai aur extra space O(S · 2^c) hai.

Aam galti: sirf wahi pairings rakhna jo ab tak best hain. Chaar ki row me ek pair kam karne se dono ends neeche pair bana sakte hain.

**Agar andar wala DP ek chhoti table hai, to table ko hi state banao.**
