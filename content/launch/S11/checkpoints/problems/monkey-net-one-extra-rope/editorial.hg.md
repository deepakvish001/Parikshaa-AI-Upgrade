## Samasya

**Har knot ke liye wahan baandhi jaane wali ek nayi ladi ki length batao jisse doosra keeper jeete.**

```text
Input   Output
4       3 1 1 -1
1 2
1 3
3 4
```

Knot 2 wali branch ka number 1 hai aur knot 3 wali ka 2. Unka XOR 3 hai, to abhi pehla keeper jeetta hai. Knot 1 par 3 ki ladi XOR 0 kar deti hai. Knot 2 ya 3 par ek rassi dono branches barabar kar deti hai. Jawab 3, 1, 1, -1 hai.

## Samasya samjho

- Ek rassi kaatne se uske neeche ka sab kuch hat jaata hai.
- Har knot ka sawaal asli jaal par alag se hai.
- `L` nayi rassiyan knot `u` ke neeche ek seedhi ladi banati hain.

> **Note:** Knot ki har branch ek alag chhota game hai, isliye unke numbers XOR se judte hain. Jis branch ke upar ek rassi aur lagi ho, uska number 1 badh jaata hai.

## Hal tak pahuncho

### Example 1: 3 rassiyon ki ek seedhi ladi

Knots 1-2-3-4 ek line me lo. Knot 1 ka number 3 hai, to pehla keeper jeetta hai. Knot 1 par 3 rassiyon ki nayi ladi XOR ko 3 XOR 3 = 0 bana deti hai. Knot 2 par dekho: knot 1 ko 0 chahiye, to knot 2 ko -1 chahiye, jo hota hi nahi. Isliye sirf knot 1 ka answer hai.

**Kyun ye example?** Isse dikhta hai ki pehla keeper jeet raha ho tab bhi kisi knot ka koi answer nahi ho sakta.

### Brute force

Har knot aur har length try karke game tree search karo. Search exponential badhti hai, to ye sirf mutthi bhar rassiyon par chalti hai.

### Optimal

Knot ka number (child + 1) ka XOR hai, aur knot 1 ko 0 tak pahunchana hai. Length `L` wali nayi ladi `u` ka number purane number XOR `L` bana deti hai. To bas wo ek number chahiye jo `u` ka hona chahiye. Knot 1 se neeche jao: agar `v` ko `w` chahiye, to child `c` ke liye `new + 1 = w XOR value(v) XOR (value(c) + 1)` hona chahiye. Right side 0 ho to `c` ke neeche kuch nahi chalega. Phir `L = value(u) XOR wanted(u)`, aur ye kam se kam 1 hona chahiye.

## Code likho

Input padho, `extraRope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:monkey-net-one-extra-rope-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Ye maan lena ki upar ka badlav ladi ki length ke barabar hai. Har level ka +1 difference badal deta hai.

**Jab poochha jaye "kya jodun", to additions try karne ke bajaye chahiye wali value tree me neeche bhejo.**
