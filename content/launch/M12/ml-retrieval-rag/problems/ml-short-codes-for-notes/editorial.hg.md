## Samasya

**Chhote codes se kam se kam notes kholo aur phir bhi asli sabse paas wale notes dhoondho.**

```text
Input         Output
1             2 3 2
4 2 1 2 1 1
0
10
0
10
1 2
9 9
0 10
4 1
3 0
```

Notes 0 aur 3 ka stand-in `0 0` hai, reach 3. Unke gaps lagbhag 2.24 aur 4.12 hain, isliye floors 0.76 aur 1.12 hain. Dono khulte hain, aur note 3 distance ke square 2 ke saath jeetta hai.

## Samasya samjho

- Code har part mein alag se sabse paas wala word chunta hai.
- `reach` mein question khud lagta hai, uska code nahi.
- Floor ek vaada hai: note usse paas kabhi nahi hota.

> **Note:** Jawab exact hai, jabki zyada notes band rehte hain. Sirf ginti batati hai ki codes kitne achhe hain.

## Hal tak pahuncho

### Example 1: reach, gap se chhota

Question ek stand-in se 1 door hai, aur note usi stand-in se 6 door. Note sabse paas 5 par aur sabse door 7 par ho sakta hai. Isliye uska floor 5 hai, 0 nahi. Agar koi aur note 4 par khul chuka hai to ye band rehta hai.

**Kyun ye example?** Yahan seedha farq 1 − 6 negative hai, aur use 0 par kaatne se ek note bekaar khulta hai.

### Brute force

Saare stand-ins banao, aur har note kholne ke baad saare khule distances dobara sort karo. 5,000 notes ke liye ye bekaar hai.

### Optimal

Distance ke squares parts par judte hain. Isliye `m` rows aur `c` columns ki ek table har reach ko `m` look-ups mein de deti hai. Triangle inequality se floor reach aur gap ka farq hai, bina sign ke. Floor se sort karo aur `k` sabse achhe asli distances heap mein rakho. Jab ek floor unmein sabse kharab se aage nikle, to baad ke saare floors bhi nikalte hain.

## Code likho

Input padho, `open_few` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · c · d + q · (c · d + n · m + n log n)) hai aur extra space O(n · c) hai.

Aam galti: Reach ko hi floor maan lena. Note apne stand-in se question ki taraf ho sakta hai, code ke bataye se zyada paas.

**Jis code ki galti pata ho wo sirf andaza nahi, ek guarantee hai.**
