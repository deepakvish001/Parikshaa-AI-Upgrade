## Samasya

**Sales ko rank se seat mein badlo, aur nayi dukaanon ko purani dukaanon ki seedhi par bithao.**

```text
Input            Output
1                0.750000 0.000000 0.375000 0.375000 1.000000
5 4              0.562500 0.375000 0.000000 1.000000
40 10 20 20 60
30 20 5 90
```

Sort karne par purani sales 10, 20, 20, 40 aur 60 hain. Dono 20 jagah 1.5 baantti hain, yaani seat 0.375, aur 30, 40 ki seat 0.75 tak aadhe raaste par hai.

## Samasya samjho

- Jagah 0 se shuru hoti hai, isliye akeli sabse chhoti dukaan ki seat theek 0 hai.
- Nayi dukaanein `n`, jagahon ya ek doosre ko kabhi nahi badalti.
- Purani range ke bahar seat 0 ya 1 hai, chahe kinare ki dukaanein kahin aur baithi hon.

> **Note:** Bahut badi sales wali dukaan bhi baaki jaisi ek hi seat leti hai. Isiliye column mein ajeeb values hon to ranks surakshit hain.

## Hal tak pahuncho

### Example 1: mele ke chaar stall

Purani sales 8, 2, 8 aur 5. Jagah: 2 ki 0, 5 ki 1, dono 8 ki 2.5. Seats: 0, 0.3333 aur 0.8333. 6 wala naya stall 5 se 8 ke ek tihai raaste par hai, isliye seat 0.5. 9 wale ko 1 milta hai.

**Kyun ye example?** Sabse upar ki jagah baanti hui hai, isliye purani sabse badi seat 1 se kam hai, phir bhi behtar naye stall ko 1 milta hai.

### Brute force

Har dukaan ke liye saari purani dukaanon par chal kar chhoti aur barabar gino. 40,000 purani aur 40,000 nayi dukaanon par ye 3 billion se zyada steps hain.

### Optimal

Har alag purani value ko ek baar, sort karke, uski count ke saath rakho. Usse pehle ki counts ka running sum uske group ki pehli jagah hai, aur count minus ek ka aadha jodne par average milta hai. `np.unique` ka wapas ka raasta har purani dukaan ko seat deta hai. Yahi sorted points seedhi hain: `np.interp` dono padosi aur beech ki value nikal deta hai.

## Code likho

Input padho, `give_seats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + m log n) hai aur extra space O(n + m) hai.

Aam galti: Dono kinare bhool jaana. `np.interp` range ke bahar aakhri seat hi dohrata hai, jab tak tum khud na batao.

**Purani rows se ek chhoti sorted table seekho, phir nayi values ko bas usmein dekho.**
