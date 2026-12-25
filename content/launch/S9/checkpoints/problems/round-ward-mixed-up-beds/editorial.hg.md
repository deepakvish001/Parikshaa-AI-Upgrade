## Samasya

**Porter ke kam se kam chakkar me har patient ko sahi bed par pahunchao.**

```text
Input             Output
8                 2
5 1 6 3 4 2 7 8
```

Sample 1 me do odd beds par even patients hain. Muft swaps kisi patient ka rang kabhi nahi badalte, isliye do chakkar chahiye, aur do kaafi hain.

## Samasya samjho

- Odd beds ko laal aur even beds ko neela rang do.
- Patient galat rang par hai jab patient aur bed ki parity alag ho.
- Laal beds par jitne galat patients hain, neele par bhi utne hi hain.

> **Note:** Odd length ke circle me bed `n` aur `2` ke beech bhi ek hi bed hai, aur ye ek odd aur ek even bed hain.

## Hal tak pahuncho

### Example 1: paanch beds aur chhe beds

5 beds me skip swaps 1, 3, 5, 2, 4 aur wapas 1 jaate hain. Ye chain har bed ko chhooti hai, to koi bhi order muft ban jaata hai. 6 beds me chains 1, 3, 5 aur 2, 4, 6 hain. `2 1 3 4 5 6` lo: ek laal bed par even patient hai, to ek chakkar.

**Kyun ye example?** Dono size bilkul alag chalte hain, aur yahi is problem ki jaan hai.

### Brute force

Cost 0 aur cost 1 moves ke saath har arrangement search karo. 8 beds tak chalta hai, usse bade par nahi.

### Optimal

Ek chain par muft swaps chain ko kisi bhi tarah saja sakte hain. `n` odd ho to ek hi chain hai, jawab 0. `n` even ho to do chains hain. Side swap chains ko jodta hai aur galat laal beds ki ginti zyada se zyada ek badalta hai, to kam se kam utne chakkar chahiye. Utne kaafi bhi hain: muft swaps se ek galat laal aur ek galat neele patient ko bagal me lao, aur ek chakkar me badal do. Phir har chain muft sort karo.

## Code likho

Input padho, `fewestPorterTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-ward-mixed-up-beds-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: bhool jaana ki ward circle hai, ya dono rang ke galat patients gin kar do baar paisa dena.

**Pehle dekho muft moves kya kabhi nahi badal sakte, phir check karo ki board ki shape wo niyam todti hai ya nahi.**
