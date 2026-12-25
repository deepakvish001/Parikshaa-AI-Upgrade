## Samasya

**Har badlaav ke baad sabse tez crew aur flooded cave dhoondo jinki distance pipe me aa jaye.**

```text
Input       Output
6 7         -1
1 1 2 2 3   -1
1 4 2 2     4
3 6         4
3 1         6
1 3 5 1     -1
4 1         -1
2 3
4 6
```

Cave 4 ki crew cave 1 tak minute 2 + 2 = 4 par pahunchti hai. Cave 3 ki crew ko 5 + 1 = 6 chahiye. Cave 1 sookhne par cave 3 ki crew ke liye cave 6 bachti hai. Phir ye crew ghar jaati hai.

## Samasya samjho

- Crew sirf un caves tak pahunchti hai jo zyada se zyada `r` tunnels door hain.
- Sabse paas ki crew hamesha best nahi: wo der se shuru kar sakti hai.
- Crews aur paani kisi bhi kram me aate jaate hain.

> **Note:** Cheezein gaayab bhi hoti hain, to chalta hua minimum kaafi nahi.

## Hal tak pahuncho

### Example 1: teen branches wala ek centre

Centre se crew A (a = 1, r = 3) 2 door hai: cost 3, bacha pipe 1. Crew B (a = 6, r = 9) 1 door hai: cost 7, bacha pipe 8. Paani 2 door hai. A ka bacha pipe kam hai. B se 7 + 2 = 9 milta hai. Distance 1 par naya paani A ke saath 3 + 1 = 4 deta hai.

**Kyun ye example?** Tez crew ka pipe chhota hai, to sirf cost se faisla nahi hota.

### Brute force

Har line ke baad saari jodiyan naapo. 7000 crews aur 7000 flooded caves ho to ye 49 million raaste hain, 30000 baar.

### Optimal

Mine ko centres par todo, to har cave ke O(log n) centres hain. Centre par distance `d` wale paani ka index `d` hai, aur distance `e` wali crew ka index `r - e` aur cost `a + e`. Jodi tab chalti hai jab paani ka index bada na ho. Agar dono ek hi branch me hain, to centre se hokar raasta sirf zyada lamba hai, to jodi yahan chhoot sakti hai ya mehngi ho sakti hai, par sasti kabhi nahi; uska asli centre use dhoond leta hai. Index par segment tree left ke pehle paani ko right ki sabse sasti crew se jodta hai. Ek hi index wali crews heap me rehti hain.

## Code likho

Input padho, `firstPumping` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-pipe-to-a-flooded-cave-run]]

Time complexity O(n · log n + q · log² n) hai aur extra space O((n + q) · log n) hai.

Aam galti: jis crew ka pipe centre se pehle khatam ho jaye use index 0 par rakhna.

**Minimum ke liye zyada lamba raasta nuksaan nahi karta, to kuch ghatana nahi padta.**
