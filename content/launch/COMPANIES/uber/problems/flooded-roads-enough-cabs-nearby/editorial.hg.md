## Samasya

**Har rider aur cabs ki ginti ke liye wo aakhri flood batao jiske baad bhi kaafi cabs pahunch me hain.**

```text
Input       Output
5 5 5 4     3
2 0 3 2 4   2
1 2         0
2 3         -1
3 4
4 5
1 3
4 1 3 5 2
1 4
4 6
5 8
2 12
```

Doobe roads ulte order me jodne par time 3 par junctions 1 se 3 saath hain (5 cabs), junction 4 time 2 par judta hai aur junction 5 sirf time 0 par. Isliye chaar jawab 3, 2, 0 aur -1 hain.

## Samasya samjho

- Time `t` ka matlab hai pehle `t` floods ho chuke hain.
- Ginti me rider ke apne junction ki cabs bhi aati hain.
- `-1` matlab `t = 0` par bhi shart poori nahi hoti.

> **Note:** t badhne par pahunch wali cabs sirf ghatti hain, isliye jawab ek sabse bada t hai.

## Hal tak pahuncho

### Example 1: ek chain jo ek sire se doobti hai

Junctions 1-2-3 par cabs 1, 1, 5 hain. Pehle road 2-3 doobta hai, phir road 1-2. Ulte order me pehle 1-2 time 1 par, phir 2-3 time 0 par judta hai. Junction 1 ko 2 cabs chahiye to jawab 1, aur 7 chahiye to 0.

**Kyun ye example?** Isse dikhta hai ki merge ka time us state me ho chuke floods ki ginti hai.

### Brute force

Har sawaal ke liye har t aazmao aur har baar sheher dobara search karo. 20000 floods aur 20000 sawaalon par ye ek trillion se bhi zyada steps hai.

### Optimal

Saare floods ke baad wali state se shuru karo, kabhi na band hone wale roads jodo, phir doobe roads aakhri se pehle tak wapas jodo. Path compression ke bina union by size lagao. Har group head (time, cabs) ki list rakhta hai. u se uski list me pehli entry dhundo jisme kam se kam k cabs hon; na mile to parent par jao aur sirf us entry se aage dekho jahan u ka group juda tha.

## Code likho

Input padho, `lastSafe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flooded-roads-enough-cabs-near-run]]

Time complexity O((n + m) log n + q log² n) hai aur extra space O(n + m) hai.

Aam galti: parent ki poori history search karna. Join se pehle ki entries us group ki hain jisme tumhara junction tha hi nahi.

**Jab cheezein sirf hatti hain, to time ulta padho, tab sirf judti hain.**
