## Samasya

**Dock se parcel wale har locker tak ke sabse chhote walk ki expected length nikaalo.**

```text
Input   Output
4 10    3
8 50
13 50
10 90
1 0
```

8 aur 13 wale lockers me parcel hone ka chance aadha hai. Chaar cases me walk 0, 2, 3 aur 7 hai, aur unka average 3 hai.

## Samasya samjho

- Har taraf sirf sabse door wala parcel maayne rakhta hai.
- Robot pehle paas wale chhor par jaata hai, wapas aata hai, aur doosre chhor par khatam karta hai.
- Dock wala locker aur chance 0 wala locker kuch nahi jodte.

> **Note:** Average saare parcel sets par hai, isliye do baar chalne wali side set ke saath badalti hai.

## Hal tak pahuncho

### Example 1: har taraf ek locker

Dock 0 par, right me 4 par ek locker chance aadha, aur left me 2 par ek pakka. Right wala parcel na ho to walk 2. Ho to walk 2 + 2 + 4 = 8. Average 5.

**Kyun ye example?** Ek side pakki aur ek random hai, to dikhta hai ki do baar chalne wali side parcels pata hone ke baad tay hoti hai.

### Brute force

Parcel wale lockers ka har set lo, walk nikaalo aur chance se guna karo. 2^n sets hain, 40000 lockers par namumkin.

### Optimal

Maan lo L aur R sabse door wale parcels ki doori hai. Walk L + R + min(L, R) hai. Har locker ki doori par doori ko kaato. Ek tukde me L ke pahunchne ka chance, door wale left lockers ke khaali hone ke chances ke product ko ek me se ghata kar milta hai, aur R ka bhi. Length gunaa a, plus length gunaa b, plus length gunaa a·b jodo. Saari dooriyan badi se chhoti sort karne par dono products taiyaar rehte hain.

## Code likho

Input padho, `expectedWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:locker-rail-robot-shortest-rou-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: E[L] aur E[R] me se chhota lena. Minimum ki expected value, expected values ka minimum nahi hoti.

**Pehle har case ki cost likho, phir term by term expectation lo.**
