## Samasya

**Crates ka order chuno taaki sabse bada delay sabse chhota ho, upar wala crate pehle khule.**

```text
Input    Output
5        1
0 3 4
1 2 9
0 4 6
0 1 30
2 2 10
```

Crate 2 crate 5 ke upar hai aur crate 1 crate 2 ke, to dono ko neeche ki urgency milti hai. Order 1, 3, 2, 5, 4 ka sabse bada delay 1 hai.

## Samasya samjho

- `p[i]` wo crate hai jo crate `i` se pehle khulna chahiye.
- Sirf sabse kharab crate gina jaata hai, total delay nahi.
- Sab time par ho to jawab 0 hai.

> **Note:** Urgent crate ke upar rakha aaram wala crate bhi urgent hai.

## Hal tak pahuncho

### Example 1: aaram wale ke neeche urgent crate

Crate A 2 minute leta hai, buyer 100 par; uske neeche B 2 minute, buyer 4 par; aur C 5 minute, buyer 7 par. Sabse jaldi wale open buyer se C pehle aata hai aur B 9 par khatam hota hai. A aur B pehle karo to B 4 par aur C 9 par, yaani 5 ki jagah 2 late.

**Kyun ye example?** Isse sabse urgent open crate wala natural rule toot jaata hai.

### Brute force

Har legal order try karo. 30000 crates par orders ki ginti soch se bhi badi hai.

### Optimal

Agar crate i ko `d[i]` tak hona hai, to upar wale ko `d[i] − t[i]` tak. Isliye n se 1 tak `due[p] = min(due[p], due[i] − t[i])` karo, kyunki har upar wale ka number chhota hai. Ab upar wale ki deadline hamesha neeche wale se chhoti hai, to `due` se sort karna legal order hai. Ye best bhi hai: galat deadline order wale do padosi, jo ek doosre par nahi rakhe, unhe swap karne se sabse badi lateness kabhi kharab nahi hoti.

## Code likho

Input padho, `worstDelay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stacked-crates-behind-stall-de-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: open crates ka heap unki apni buyer time se. Wo neeche chhupi urgency nahi dekh paata.

**Jab niyam order majboor kare, to deadline ko us par ulta behne do.**
