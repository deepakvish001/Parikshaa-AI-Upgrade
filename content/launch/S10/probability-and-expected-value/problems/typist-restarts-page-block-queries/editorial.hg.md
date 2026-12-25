## Samasya

**Har kaam ke liye lines l..r ko ek saaf run me type karne ke expected seconds nikalo.**

```text
Input    Output
2 2      10
3 4      4
50 100
1 2
2 2
```

Line 1 ko 3 seconds lagte hain aur aadhi baar sahi hoti hai, to 6 seconds expected hain. Line 2 pakki hai, to poora kaam 6 + 4 = 10 ka hai.

## Samasya samjho

- Fail hui line ka bhi poora time lagta hai.
- Galti ke baad kaam line l se shuru hota hai, line 1 se nahi.
- Ek line wale kaam me average t / p lagta hai.

> **Note:** Restart ki wajah se baad wali mushkil line pehle ke saare kharch ko multiply kar deti hai.

## Hal tak pahuncho

### Example 1: aadhe chance wali do lines

2 aur 6 seconds ki lines, dono 50 percent. Line 1 ke baad expected time 2 / 0.5 = 4 hai. Line 2 se (4 + 6) / 0.5 = 20.

**Kyun ye example?** Har line ka t / p jodne se 16 aata, jo kam hai.

### Brute force

Har kaam ke equations line by line solve karo. Har kaam me n steps, kul 10^9 se zyada.

### Optimal

Agar i se pehle ki lines ka expected time E hai, to line i ki ek koshish E plus t_i seconds ke baad hoti hai. Wo p chance se chalti hai, warna sab dobara, to naya E hai (E + t_i) / p. Kholne par jawab t_i / (p_i · ... · p_r) ka jod hai. Q_i yaani i tak 1/p ka product, aur t_i / Q_(i-1) ke prefix sums rakho. Jawab Q_r times prefix sums ka difference hai.

## Code likho

Input padho, `typingTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-restarts-page-block-que-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: har line ko akela maan kar t / p jodna.

**Restart "jodo, phir divide karo" ban jaata hai, aur wo prefix sums me khul jaata hai.**
