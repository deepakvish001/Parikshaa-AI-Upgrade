## Samasya

**Ring ke saare stands ka kaam k arms se sabse kam kitne minute me khatam hoga.**

```text
Input       Output
5 4         8
3 3 3 3 3
```

Har padosi jodi me 6 minute hain, par 5 stands ki ring sirf 2 ko busy rakh sakti hai. 15 bata 2, upar round karke, 8 hai.

## Samasya samjho

- `a[i]` kaam ki matra hai, ek akela job nahi: ise alag alag minutes me kaat sakte hain.
- Ek arm ek minute me ek stand ko deta hai.
- Pehla aur aakhri stand bhi padosi hain.

> **Note:** Dono limits dekhna aasaan hai. Hairani ye hai ki aur kuch nahi chahiye.

## Hal tak pahuncho

### Example 1: ek bhaari stand aur ek odd ring

3 stands lo, kaam 4, 1, 1 aur 2 arms. 3 ki ring me sirf 1 stand busy ho sakta hai, to 6 minute chahiye. Sabse badi jodi sirf 5 hai, to kul kaam faisla karta hai.

**Kyun ye example?** Isse dikhta hai ki arms ki ginti bekaar ho sakti hai, kyunki ring khud kam allow karti hai.

### Brute force

Har minute ke liye stands ka har allowed set aazmao aur states yaad rakho. Ye exponential badhta hai aur sirf kuch chhote stands par chalta hai.

### Optimal

Do padosi kabhi ek minute share nahi karte, to time unke jod se kam nahi. Ek minute zyada se zyada `m = min(k, n // 2)` stands ko deta hai, to time kul kaam bata `m` se kam nahi. Time `T` ko dono me se bada lo, aur stands ko `T` lambe track par cyclic tareeke se minutes do, pehle ring ki har doosri jagah lekar; dono limits padosiyon ko alag rakhti hain. To jawab badi limit hai.

## Code likho

Input padho, `minMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-table-arms-wheel-stands-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: jab `k`, `n // 2` se bada ho tab bhi `k` se bhaag dena.

**Pehle har simple lower bound likho, phir brute force se check karo ki wo kaafi hain ya nahi.**
