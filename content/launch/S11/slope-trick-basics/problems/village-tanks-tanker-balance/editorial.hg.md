## Samasya

**Har gaon kitna bheje ye chuno taaki saara paani mil jaye aur diesel sabse kam lage.**

```text
Input     Output
3         10
2 -5 -1
4 1 0
5 2
```

Gaon 1 ko kam se kam 2 loads bhejne hain. Wo 5 km wali pehli road paar karte hain, to us road par 10 lagta hai. Doosra gaon dono le leta hai, to doosri road se kuch nahi jaata.

## Samasya samjho

- `t_i` bhejne par positive aur lene par negative hai.
- Sirf road paar karne wale loads par diesel lagta hai.
- Jab 0, [lo ka jod, hi ka jod] ke bahar ho to jawab -1 hai.

> **Note:** Road i par loads theek t ke pehle i values ka jod hai, to poora problem us running sum ke baare me hai.

## Hal tak pahuncho

### Example 1: do dene walon ke beech ek lene wala

Gaon 2 ko 3 loads chahiye, aur gaon 1 aur 3 me se har ek 3 tak de sakta hai, roads 4 aur 1 km ki. Teeno gaon 3 se lene me 3 lagta hai, jabki gaon 1 se har load 4 ka padta. To jawab 3 hai.

**Kyun ye example?** Sasta dene wala lene wale ke peeche hai, to baaye se daaye chalne wala choice use pehle nahi jaan sakta.

### Brute force

Har road par loads ki har sankhya ki table. Har road par 5 · 10^7 tak aisi sankhyaein ho sakti hain, bahut zyada.

### Optimal

F(x) maano pehle i gaon ka sabse sasta kharch jab gaon i se x loads aage jaate hain. F convex hai. Range [lo, hi] wala gaon F(x) ko F(x - t) ke minimum se badalta hai: girne wala hissa lo se aur badhne wala hi se shift hota hai, aur flat bottom chauda ho jaata hai. Breakpoints ko lazy shift ke saath left max-heap aur right min-heap me rakho. Road g guna |x| jodti hai: dono taraf 0 par g weight daalo aur g weight paar le jao, har unit ki doori jodte hue. Shuru me 0 par bahut bade weight ke do breakpoints batate hain ki gaon 1 me bahar se kuch nahi aata. Ant me F(0) padho.

## Code likho

Input padho, `tankerCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-tanks-tanker-balance-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: F(0) ki jagah F ka minimum lautana, ya bhoolna ki shuru ka function sirf x = 0 par allowed hai.

**Choice ki range convex function ke do hisson ka shift hai.**
