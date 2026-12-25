## Samasya

**Sabse kam minute nikaalo jinme saare ballots sort ho jayein, har ballot zyada se zyada ek office door jaaye.**

```text
Input      Output
4          5
12 0 4 3
1 2 0 1
```

19 ballots hain. Kaam ke clerk office 1, 2 aur 4 par hain, kul chaar, to 4 minute me sirf 16 hote hain. 5 minute kaafi hain.

## Samasya samjho

- `x[i]` ballots office `i` se shuru hote hain, aur `w[i]` clerk wahan baithe hain.
- Ballot apne office par ya seedhe padosi par sort ho sakta hai.
- `-1` ka matlab hai kuch ballots ki pahunch me koi clerk nahi.

> **Note:** `T` minute me office `j` zyada se zyada `w[j] × T` ballots khatam kar sakta hai, aur us had tak koi bhi batwara possible hai.

## Hal tak pahuncho

### Example 1: do dher aur do clerk

`x = 3, 3, 0` aur `w = 1, 1, 0` lo. 3 minute me office 1 apne 3 karta hai, aur office 2 apne 3. 2 minute me 6 me se sirf 4 ho sakte hain. To jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki had pahunch wale clerks tay karte hain, akela ek office nahi.

### Brute force

Offices ke har group ko aas-paas kaafi clerk chahiye, to saare groups me sabse bada ratio lo. Groups 2 ki power `n` hote hain.

### Optimal

Agar `T` kaafi hai to bada `T` bhi kaafi hai, to binary search karo. Ek `T` ke liye left se right chalo. Office `j` pehle office `j - 1` ka bacha hua leta hai, kyunki baad me koi nahi le sakta. Wo na samaye to `T` chhota hai. Phir apne ballots, aur bachi jagah office `j + 1` ko. Aakhir me kuch nahi bachna chahiye. Kul ballots ek safe upper end hai; wo bhi fail ho to -1 print karo.

## Code likho

Input padho, `leastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:letters-sorted-at-next-door-of-run]]

Time complexity O(n log S), S is the total number of ballots hai aur extra space O(1) hai.

Aam galti: office se pehle apne ballots karwana. Tab left padosi ka aakhri mauka chala jaata hai.

**Line par pehle use serve karo jiske paas sabse kam mauke bache hain.**
