## Samasya

**Ek tree par, jiske stations ke types badalte hain, har ride ke liye wo types gino jo odd baar aate hain.**

```text
Input       Output
5 4         2
1 2 2 3 4   4
1 1 2 2     3
2 4 3
1 3 5
2 4 3
2 4 5
```

Ride 4, 2, 1, 3 par type 2 do baar milta hai, to uski batti phir band ho jaati hai aur 1 aur 3 jali rehti hain.

## Samasya samjho

- Batti sirf odd ya even dikhati hai, isliye do barabar stations kat jaate hain.
- Types `n` tak jaate hain, to battiyon ki row me 34000 tak bits hain.
- Station number depth ke baare me kuch nahi batata.

> **Note:** Har type ki sirf parity chahiye. Isliye XOR sahi tool hai.

## Hal tak pahuncho

### Example 1: do chadhaiyan jinka ek hissa common hai

Line 1, 2, 3 lo, aur 4 bhi 2 ke neeche, types 5, 6, 7, 8. Station 1 se 3 ki row 5, 6, 7 hai aur 4 ki row 5, 6, 8. XOR 7, 8 deta hai. Ride 3, 2, 4 ke types 7, 6, 8 hain, to milne wale station ka type 6 wapas daalo.

**Kyun ye example?** Common hissa kat jaata hai, par milne wala station bhi kat jaata hai aur use wapas laana padta hai.

### Brute force

Har ride chadhne me 34000 steps tak lagte hain, kul karib 1.1 billion baar battiyan palatti hain.

### Optimal

Leaves se upar jao aur station ko tab mark karo jab wo pichhle mark se 200 kadam upar ho. Marks zyada se zyada `n / 200` hain, aur har mark ke paas station 1 se apni ride ki lamp row hai. Ride do rows leti hai, unka XOR karti hai, har sire par zyada se zyada 200 kadam chadhti hai, aur milne wale station ko wapas daalti hai. Badlaav apne neeche ke marks ki rows me do bits palatta hai.

## Code likho

Input padho, `lampsLit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cab-lamps-after-metro-ride-run]]

Time complexity O((n + q) · (n / 64 + √n)) hai aur extra space O(n + (n / √n) · n / 64) hai.

Aam galti: har station ki row rakhna. Ye 145 MB hai, aur ek badlaav un sabko chhu sakta hai.

**Lambe hisse ke liye thodi rows, baaki ke liye chhota sa raasta.**
