## Samasya

**Hubs khulte-band hote hue, zone ke un junctions ko gino jo zone ke top junction wala hi hub use karte hain.**

```text
Input     Output
5 4       5
1 1 3 3   2
2 1       3
1 3
2 1
2 3
```

Bina hub ke paanchon junctions match karte hain. Junction 3 ka hub 3, 4 aur 5 ko apna bana leta hai, to junction 1 ke paas do bachte hain.

## Samasya samjho

- Junction ka hub uske upar ya khud par sabse paas wala khula hub hai.
- Zone ke andar khula hub apna poora hissa alag kar leta hai.
- `v` ke upar ke hubs ye nahi badalte ki kaun `v` ke saath hai, wo bas har ginti badhate hain.

> **Note:** Flip ek poore zone ka ek number badalta hai, aur zone depth-first kram me lagataar tukde hain.

## Hal tak pahuncho

### Example 1: do hubs wali chain

Chain 1-2-3-4 lo jisme 2 aur 4 par hubs hain. Raaste ke khule hubs ki ginti 0, 1, 1, 2 hai. v = 2 ke zone me 1, 1, 2 hain, to sabse chhoti value 1 do baar aati hai: junctions 2 aur 3.

**Kyun ye example?** Nested hubs hi wo jagah hai jahan zones ko seedha ghatana galat ho jaata hai.

### Brute force

Har sawaal par zone ke har junction se upar chalkar uska hub dhoondho. Lambi road par ye bahut slow hai.

### Optimal

`c(x)` = x se depot tak ke raaste par khule hubs. v ke zone me `c(x) ≥ c(v)`, aur barabar tabhi jab beech me koi hub nahi, yaani x wahi hub share karta hai. Junctions ko depth-first kram me rakho, flip par zone me ±1 jodo, aur segment tree me minimum aur uski ginti rakho.

## Code likho

Input padho, `sharedHub` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:who-shares-your-bike-charging-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: v ke neeche ke saare khule hubs ke zones ghatana, jisse nested wale do baar ghat jaate hain.

**Jinke beech koi extra hub nahi unhe ginna matlab minimum ginna.**
