## Samasya

**`M` minute me fit hone wali dishes aur plates chuno, har used dish ka paste ek baar, aur sabse zyada paise.**

```text
Input    Output
4 20     275
8 3 50
1 5 60
2 4 40
9 1 25
```

Dish 4 ka paste lamba hai par plates bahut tez, to 9 + 11 minute me 11 plates aur 275 rupaye.

## Samasya samjho

- Paste ka time har banne wali dish ke liye ek baar lagta hai.
- Dish ki kitni bhi plates ho sakti hain, ya ek bhi nahi.
- Bache minute kuch nahi kamate.

> **Note:** Dish ki pehli plate baaki se zyada time leti hai, isliye dish ek simple knapsack item nahi hai.

## Hal tak pahuncho

### Example 1: 4 minute paste wali ek dish

10 minute, paste 4, plate 2 aur pay 10 lo. Pehli plate 6 minute par banti hai. Doosri 8 par aur teesri 10 par, to jawab 30.

**Kyun ye example?** Har plate par paste jodte to yahan sirf ek plate banti.

### Brute force

Har dish aur har time ke liye plates ki har ginti try karo. `M` = 10000 aur tez plates par karib 5 billion steps.

### Optimal

`best[t]` pichhli dishes ka rakho. Nayi dish ke liye `use[t]` banao: `t` minute me best kamai jab is dish ki kam se kam ek plate ho. Aakhri plate ya to pehli hai, `best[t - setup - cook] + pay`, ya aage wali, `use[t - cook] + pay`. `use` ko seedha bharo, phir har `best[t]` ko khud aur `use[t]` me se bada karo.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kitchen-dishes-with-setup-time-run]]

Time complexity O(n · M) hai aur extra space O(M) hai.

Aam galti: dish ko pehli plate aur extra plate ke do items me todna. Tab extra plates bina paste ke chun li jaati hain.

**Ek baar lagne wale kharch ke liye doosri state chahiye jo bataye ki item chalu ho chuka hai.**
