## Samasya

**Har saal-range ke liye padosi trays ka sabse lamba block batao jinke coins us range me hain.**

```text
Input           Output
7 4             3
5 3 9 4 5 4 1   3
3 5             0
3 5             7
6 8
1 9
```

Saal 3 se 5 trays 1, 2, 4, 5 aur 6 jalate hain. Trays 4, 5, 6 sabse lambi kataar hain, to jawab 3 hai.

## Samasya samjho

- Sawaal saal chunta hai, aur jawab trays me naapa jaata hai.
- Tray tab roshan hai jab `x ≤ year ≤ y` ho.
- Koi tray roshan na ho to jawab 0 hai.

> **Note:** Daur ki trays bikhri hoti hain, to trays par koi window unhe bayaan nahi kar sakti.

## Hal tak pahuncho

### Example 1: do kataaron ka judna

Saal 1 3 2 1 1 lo. Saal 1 se 1 ke liye trays 1, 4, 5 roshan hain aur jawab 2 hai. Ab saal 2 bhi lo: tray 3, trays 4 aur 5 se judti hai, to jawab 3 hai. Saal 3 bhi lo: tray 2 sab ko jod deti hai aur jawab 5 hai.

**Kyun ye example?** Isse dikhta hai ki saal ke kram me coins jodne par kataarein sirf judti hain.

### Brute force

Har daur par saari trays par chalo. 40000 guna 40000 steps, bahut slow.

### Optimal

Trays ko saal se sort karo. Tab daur is list ki ek range hai, jo do binary searches se milti hai. Tray jalane par bagal wali kataaron ki lambai padho aur judi kataar ke dono siron par nayi lambai likho. Lamp nikaalna kataar ko todta, to ye kabhi mat karo: ranges ko unki shuruat ke block se group karo, sirf ant badhao, phir shuruat wale block ke thode coins jalao, jawab note karo aur badle hue cells wapas lao. Python code yahi jawab bade integers ke bit sets se nikaalta hai.

## Code likho

Input padho, `longestStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-lit-stretch-for-era-run]]

Time complexity O(n · √q + q · √q) hai aur extra space O(n + V + q) hai.

Aam galti: undo ke baad bhi best lambai rakhna, ya undo bhool jaana.

**Jab jodna aasaan aur hatana mushkil ho, to jodo aur phir rollback karo.**
