## Samasya

**Convex polygon ko triangles me aise baanto ki kono ke products ka sum sabse chhota ho.**

```text
Input       Output
5           38
1 2 3 4 5
```

1 number wale khambe se rassiyan baandhne par triangles ka daam 1×2×3, 1×3×4 aur 1×4×5 hai, yaani 6 + 12 + 20 = 38.

## Samasya samjho

- `w` polygon ke chaaron taraf chalta hai, to aakhri khamba pehle ka padosi hai.
- `n` kono ke har baantne me theek `n - 2` triangles hote hain.
- `n = 3` par kuch chunna hi nahi hai.

> **Note:** Rassiyan cross nahi kar sakti.

## Hal tak pahuncho

### Example 1: ek case jahan sabse chhote khambe se rassi nahi nikalti

10, 11, 100, 11 lo. 10 se 100 tak rassi ho to do tukde 11000 ke bante hain, kul 22000. Dono 11 wale khambon ke beech rassi ho to tukde 1210 aur 12100 ke bante hain, kul 13310.

**Kyun ye example?** Isse dikhta hai ki sabse chhote khambe wala seedha niyam fail ho jaata hai.

### Brute force

Ek ek kona kaato aur har order try karo. Orders ki ginti factorial ki tarah badhti hai, to 300 khambon se bahut pehle ye ruk jaata hai.

### Optimal

Kisi hisse me khambe i aur khambe j ke beech ki side ek hi triangle me hoti hai. Uska teesra kona k chuno. Us triangle ka daam w[i]·w[k]·w[j] hai. Bachta hai i se k tak ka hissa aur k se j tak ka hissa, aur dono alag alag hain. Isliye hisse ka daam, saare k par, do chhote daamon aur us product ke jod me sabse chhota hai. Do khambon wale hisse ka daam 0 hai. Table ko badhti length me bharo, aur saare khambon wala hissa jawab hai.

## Code likho

Input padho, `smallestBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cheapest-polygon-cuts-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: greedy tarike se kaatna, ya table aise order me bharna ki abhi tak na bane hisse padhne pade.

**Jab ek chunav ghere ko do alag hisson me baant de, to intervals par table socho.**
