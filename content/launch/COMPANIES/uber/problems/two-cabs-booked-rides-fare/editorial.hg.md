## Samasya

**Booked rides do cabs me baanto, har pickup time par ho, aur sabse zyada kamao.**

```text
Input             Output
3                 120
0 0 0 9
0 1 0 2 0 3 50
5 0 6 0 0 10 40
0 4 0 8 0 9 30
```

Cab 2 door se shuru karti hai aur sirf ride 3 tak time par pahunchti hai. Cab 1 teeno nahi kar sakti, to wo rides 1 aur 2 leti hai aur ride 3 cab 2 ko deti hai: 120.

## Samasya samjho

- Minute `L` par pahunchna bhi chalta hai.
- `E` tak rukna free hai, par cab ki ghadi aage badhti hai.
- Koi ride dono cabs chhod sakti hain.

> **Note:** Ek set aur aakhri ride ke liye jaldi khatam karna kabhi bura nahi, isliye har state me ek number kaafi hai.

## Hal tak pahuncho

### Example 1: greedy ka jaal

Maano cab 1 rides A aur B se 90, ya A aur C se 80 kama sakti hai, aur cab 2 sirf B (40) kar sakti hai. Cab 1 ko 90 dene par cab 2 ko kuch nahi, total 90. Cab 1 ko 80 aur cab 2 ko B dene par 120.

**Kyun ye example?** Isse pata chalta hai ki dono cabs ka faisla saath me hona chahiye.

### Brute force

Cab 1 ke har order aur baaki ke har order ko cab 2 ke liye aazmao. 14 rides aur dheele windows par ye sau arab se bhi zyada hai.

### Optimal

Har cab ke liye (rides ka set, aakhri ride) ka sabse jaldi finish time rakho aur har pahunchne layak ride se aage badhao. Set tab possible hai jab koi aakhri ride possible ho. Phir doosri cab ke values ko ek-ek bit karke saare subsets ke maximum se badlo, aur pehli cab ke set ko doosri ke complement ke saath jodo.

## Code likho

Input padho, `twoCabFare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-cabs-booked-rides-fare-run]]

Time complexity O(2^n · n²) hai aur extra space O(2^n · n) hai.

Aam galti: pehli cab ka best set akele chunna aur phir doosri cab ka.

**Do workers ke liye subset maximum do akele jawab sasti me jod deta hai.**
