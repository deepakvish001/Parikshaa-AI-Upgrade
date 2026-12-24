## Samasya

**Rides gino aur prefix ke liye teen best destinations suggest karo.**

```text
Input    Output
6        1
R pune   1
R puri   puri pune
S pu     2
R pune   pune puri
S p      -
S x
```

Dono ki ek ride hai aur puri baad ki, to aage. Phir pune ki doosri ride puri ko peeche karti hai.

## Samasya samjho

- Ek ride sirf ek place ki rank badalti hai.
- Wo rank sirf upar jaati hai.
- Zyada se zyada teen naam lautte hain.

> **Note:** List ke bahar wali place sirf apni ride se andar aa sakti hai, isliye kisi aur ko kabhi dhoondhna nahi padta.

## Hal tak pahuncho

### Example 1: teen ki list aur chauthi place

sa, sb, sc, sd ki ek-ek ride: s ki list sd sc sb. Ab sa ki ride: 2 rides, list sa sd sc aur sb bahar.

**Kyun ye example?** Bahar gir chuki place apni ride se wapas aati hai.

### Brute force

Saari places count aur aakhri ride ke saath rakho, har sawaal par prefix se chhaanto aur sort karo. 20000 places aur 20000 sawaal par karodon checks.

### Optimal

Har prefix ke liye zyada se zyada teen naam ki list rakho. Ride par count badhao aur naam ke har prefix par jao: naam list se nikalo, pehle aise naam se pehle daalo jiski rides zyada nahi, aur chautha girao. Sawaal rakhi hui list lautata hai.

## Code likho

Ek `RideSearch` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ride-search-three-places-run]]

Time complexity O(L) for each operation hai aur extra space O(total name length) hai.

Aam galti: ride wali place ko barabar rides walon ke peeche rakhna, ya list me ho to use na khiskana.

**Scores sirf badhein to har prefix ki chhoti top list bina rescan ke sambhal sakti hai.**
