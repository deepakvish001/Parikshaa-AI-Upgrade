## Samasya

**Plate k ke liye laddoo ka sabse bada number nikaalo, har plate par kam se kam 1, padosiyon me fark zyada se zyada 1, aur kul s se zyada nahi.**

```text
Input    Output
6 2 16   4
```

6 plates, guest plate 2 par aur 16 laddoo: line 3 4 3 2 1 1 me 14 lagte hain aur fit hai. Guest ko 5 dene par 19 chahiye, to jawab 4 hai.

## Samasya samjho

- `k` ki ginti 1 se hai, to left me `k - 1` plates hain aur right me `n - k`.
- Saare laddoo use karna zaroori nahi.
- `n` ek billion ho sakta hai, to line bana nahi sakte.

> **Note:** Agar guest ko v laddoo mil sakte hain, to v - 1 bhi mil sakte hain. Isliye fit hone wali values 1 se upar tak ek lagataar block banati hain.

## Hal tak pahuncho

### Example 1: paanch plates, guest beech me

5 plates, k = 3 aur 12 laddoo lo. v = 3 ke liye sabse sasti line 1 2 3 2 1 hai, kharch 9, to fit. v = 4 ke liye 2 3 4 3 2 hai, kharch 14, fit nahi. Jawab 3 hai, aur 3 laddoo dabbe me bach jaate hain.

**Kyun ye example?** Laddoo bache hain, phir bhi guest ko ek aur nahi mil sakta, kyunki guest ko badhane par padosiyon ko bhi badhana padta hai.

### Brute force

Har value aazmao aur line banao. Ek billion plates aur ek billion laddoo par ye namumkin hai.

### Optimal

Fixed v ke liye har doosri plate ko niyam jitna chhota hone de utna rakho: v - 1, v - 2 aur aage, par 1 se neeche kabhi nahi. Length m wali side me agar v, m se bada hai to sum m(2v - 1 - m)/2 hai. Warna v(v - 1)/2, aur bachi m - v + 1 plates par ek-ek laddoo. v par 1 se s tak binary search karo. Sum ke liye 64-bit integers lo.

## Code likho

Input padho, `mostLaddoos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-tallest-sweet-plate-at-run]]

Time complexity O(log s) hai aur extra space O(1) hai.

Aam galti: side ko 1 se neeche jaane dena, ya sum 32-bit integer me jodna. Dono se badi values sasti dikhti hain.

**Jab v ke liye haan ka matlab har chhoti value ke liye bhi haan ho, to array nahi, value search karo.**
