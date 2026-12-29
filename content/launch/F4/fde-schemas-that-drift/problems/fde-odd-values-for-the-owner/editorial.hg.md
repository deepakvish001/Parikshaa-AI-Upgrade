## Samasya

**Har column ke liye un cells ko gino jo tay type mein nahi baithte, aur teen tak alag alag examples rakho.**

```text
Input
1
{"types": {"net wt": "decimal", "size": "whole"}, "rows": [{"net wt": "4.350", "size": "12"}, {"net wt": "4.35g", "size": null}, {"net wt": "3,900", "size": "free"}]}

Output
[["net wt", 3, 2, ["4.35g", "3,900"]], ["size", 2, 1, ["free"]]]
```

`net wt` pehle aata hai, teen mein se do ajeeb cells ke saath. `size` mein do hi bhare hue cells hain, kyunki `null` khaali hai, aur unme se ek ajeeb hai.

## Samasya samjho

- Khaali aur ajeeb do alag baatein hain: khaali chal sakta hai, ajeeb kabhi nahi.
- Examples customer ka apna text hain, taaki wo use apni sheet mein dhoondh sake.
- Sabse kharab column pehle aata hai, kyunki wahi phone pehle karna hai.

> **Note:** Pattern dekhne ke liye teen examples kaafi hain: `4.35g`, `3.9 gm` aur `12g` turant bata dete hain ki karkhana unit bhi likhta hai.

## Hal tak pahuncho

### Example 1: payal bhejne wala karkhana

Column `size` ke cells hain `9`, `10 inch`, ek khaali, `10 inch` aur `free`. Chaar bhare hue hain aur teen ajeeb. Examples `10 inch` aur `free` hain, kyunki doosra `10 inch` kuch naya nahi batata.

**Kyun ye example?** Isme wo teen numbers dikhte hain jo log mila dete hain: cells, bhare hue cells aur alag text.

### Brute force

Har column ke saare ajeeb cells ek list mein jodo, phir list gino aur dohraav hatao. Jawab sahi hai, par teen dikhane ke liye hazaaron cells rakhne padte hain.

### Optimal

Rows par ek chakkar lagao. Har column ke liye do ginti aur zyada se zyada teen examples ki list rakho. Ek sakht pattern batata hai ki kya theek hai, aur date mein aakhri baat calendar ki hai. Ant mein saaf columns chhodo aur sort karo.

## Code likho

Input padho, `odd_values` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · r) per case hai aur extra space O(c) hai.

Aam galti: `int(text)` aur `float(text)` par bharosa karna. Python `1_000`, `1e3` aur `nan` ko chup chaap maan leta hai, aur `nan` weight phir har total bigaad deta hai.

**Batao kitne hain, kuch alag alag dikhao, aur kya theek hai ye apne rule se tay karo.**
