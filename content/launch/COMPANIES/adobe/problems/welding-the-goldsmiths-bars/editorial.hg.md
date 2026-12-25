## Samasya

**Padosiyon ko jodkar kam se kam chhadein bachao.**

```text
Input     Output
4         2
2 2 3 8
```

`2 2 3` judkar grade 4 ki ek chhad banti hain. `8` wali chhad apne padosi se bahut door hai, to 2 chhadein bachti hain.

## Samasya samjho

- Judi hui chhad hamesha shuru wali line ka ek lagataar tukda hoti hai.
- Barabar grades aur 1 fark wale grades jud sakte hain.
- Jodne ka kram matter karta hai, isliye agla joda chunne ka koi fixed rule safe nahi.

> **Note:** Aam version me sirf barabar grades judte hain, to ek tukde ka ek hi grade ho sakta hai. Yahan ek hi tukda alag grades de sakta hai: `2 1 1 2 2` 4 ya 5 ban sakta hai.

## Hal tak pahuncho

### Example 1: aisi line jahan kram matter karta hai

`5 4 3` lo. `5` aur `4` jodne par `6 3` banta hai aur 2 chhadein par ruk jaate hain. Pehle `4` aur `3` jodne par `5 5` banta hai, jo grade 6 ki ek chhad ban jaata hai. To jawab 1 hai.

**Kyun ye example?** Left se jodne wala tareeka is line par phas jaata hai.

### Brute force

Har allowed jod try karo aur chhoti line par dobara karo. Kramon ki ginti exponential se bhi tez badhti hai, to ye sirf lagbhag 10 chhadon tak chalta hai.

### Optimal

Maano `can[l][r]` un grades ka set hai jo tukda `l..r` ban sakta hai, bits me. Ek chhad wale tukde me uska apna grade hai. Lamba tukda har split try karta hai, dono hisson ke sets `a` aur `b`: barabar grades (`a & b`) ya 1 fark wale (`a & (b << 1)` aur `(a << 1) & b`) bade grade plus 1 dete hain. Phir `best[l]` un sab `r` par `1 + best[r+1]` ka minimum hai jinka set khaali nahi.

## Code likho

Input padho, `fewestBars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:welding-the-goldsmiths-bars-run]]

Time complexity O(n³) hai aur extra space O(n²) hai.

Aam galti: greedy se jodna, ya sirf ye yaad rakhna ki tukda ek chhad banta hai, ye nahi ki kis grade par.

**Jab merge se value badalti hai, to har interval ki possible values ko state me rakho.**
