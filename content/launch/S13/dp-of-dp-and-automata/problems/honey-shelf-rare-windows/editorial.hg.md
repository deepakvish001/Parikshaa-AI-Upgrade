## Samasya

**Saari k^n shelves par m jars ki wo windows jodo jo apni shelf ki kisi doosri window jaisi nahi hain.**

```text
Input   Output
5 4 2   60
```

32 shelves hain, har ek me do windows. Sirf ek hi kind wali 2 shelves me windows barabar hain. Baaki 30 me se har ek 2 deti hai: 60.

## Samasya samjho

- Window ko usi shelf ki baaki saari windows se milaya jaata hai, overlap karne wali se bhi.
- Sum k^n shelves par chalta hai, isliye sirf uska remainder print hota hai.

> **Note:** Ye sum wahi hai jo har pattern ke liye use theek ek baar dikhane wali shelves jodne se milta hai.

## Hal tak pahuncho

### Example 1: 2 kinds ke 2 jars wale patterns

n = 3, m = 2, k = 2 lo. Patterns 00 aur 11 shift 1 par khud par fit hote hain. Pattern 00, 001 aur 100 par ek baar aata hai, to 2 shelves. Patterns 01 aur 10 ka koi shift nahi; 01, 001, 101, 010 aur 011 par ek baar aata hai, to 4 shelves. Sum 2 · 2 + 2 · 4 = 12 hai.

**Kyun ye example?** Same shifts wale do patterns hamesha same number dete hain.

### Brute force

k^n shelves hain, aur m = 30 ke liye k^m patterns bhi bahut zyada hain.

### Optimal

Ek pattern ke liye c(z) ko 1 plus har us shift p ka z^p maano jispar wo khud par fit hota hai, aur D(z) = z^m + (1 − kz) · c(z). Pehli baar aane se pehle ke jars 1/D(z) se ginte hain, aur aakhri baar ke baad ke jars bhi. To ek baar aana 1/D(z)^2 me z^(n−m) ka coefficient deta hai. Thode terms wali recurrence 1/D(z) nikaalti hai. Ab shifts ke saare mumkin sets nikaalo: sab jagah alag se shuru karo, ek shift chuno, barabar jagahon ko jodo, aur ab jo shifts sach hain wo sab padh lo. m = 30 ke liye 392 sets milte hain. Judi hui jagahein kam se kam in shifts wale k^(azaad jagahein) patterns chhodti hain; theek inhi shifts wale paane ke liye bade sets ghatao.

## Code likho

Input padho, `rareWindows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-shelf-rare-windows-run]]

Time complexity O(C · m^3 + C^2 + C · n · m), C is the number of possible sets of shifts (392 for m = 30) hai aur extra space O(C · m + n) hai.

Aam galti: sirf sabse chhota shift aur uske multiples rakhna. `00100` jaisa pattern aise shifts par bhi fit hota hai jo multiples nahi hain.

**Jo patterns khud ko ek hi tarah overlap karte hain wo ek hi state hain.**
