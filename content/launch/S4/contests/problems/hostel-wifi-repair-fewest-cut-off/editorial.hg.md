## Samasya

**`d` minutes ki repair ka aisa start chuno ki usme kam se kam students online hon, aur sabse pehla aisa start lo.**

```text
Input    Output
4 20 4   1 6
0 5
3 8
12 19
10 13
```

Students 0-5, 3-8, 10-13 aur 12-19 online hain. Window 6-9 sirf 3-8 ko chhooti hai, to ek student disturb hota hai.

## Samasya samjho

- `l_i` aur `r_i` dono online minutes hain, isliye ek minute chhoona bhi disturb karta hai.
- Window minute `T-1` tak khatam honi chahiye.
- Din me 10^9 minutes ho sakte hain, ek-ek try karne ke liye bahut zyada.

> **Note:** Student repair se tabhi bachta hai jab wo usse pehle khatam ho ya baad me shuru ho, aur ye do group kabhi overlap nahi karte.

## Hal tak pahuncho

### Example 1: bas itna lamba gap jitna chahiye

9 minutes ka din, 3 ki repair, students 0-2 aur 6-8. Minute 0 se pehla student takrata hai. Minute 3 uske khatam hote hi hai: window 3-5 kisi se nahi takrati. Jawab 0 students, minute 3.

**Kyun ye example?** Best start theek wahan hai jahan koi student abhi nikla hai, isliye sirf wahi minutes check karne hain.

### Brute force

Har start try karo aur har student check karo. T = 10^9 aur n = 40000 par ye karib 4 · 10^13 checks hain.

### Optimal

Disturbed = `n` - (`s` se pehle khatam) - (`s+d-1` ke baad shuru). Starts aur ends sort karo to dono binary search se milte hain. Agar start ko ek minute pehle karne se haalat kharab nahi hote, to `s` sabse pehla best nahi hai. Kharab tabhi hote hain jab kisi student ka aakhri minute `s-1` ho. Isliye sirf `0` aur har fit hone wala `r_i + 1` try karo.

## Code likho

Input padho, `quietWindow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-wifi-repair-fewest-cut-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: minute 0 bhoolna, ya theek `s` par khatam hone wale student ko khatam maan lena.

**Jab window slide kar sakti ho, to pucho ki kin positions par ginti tumhare fayde me badal sakti hai.**
