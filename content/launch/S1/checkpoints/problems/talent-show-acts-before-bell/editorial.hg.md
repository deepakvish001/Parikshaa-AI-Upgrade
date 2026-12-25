## Samasya

**Wo acts gino jo bell se pehle ya bell par khatam hote hain.**

```text
Input       Output
5 20        3
5 7 6 6 1
```

Acts minute 5, 12, 18, 24 aur aage par khatam hote hain. Bell 20 par hai, to sirf pehle teen completed hain.

## Samasya samjho

- `n` acts ki ginti hai aur `T` bell ka time.
- Doosri line ke numbers show ke kram me lambaai hain.
- Theek T par khatam hone wala act gina jaata hai.

> **Note:** Ek act fit na ho to uske baad koi act nahi gina jaata, chahe wo bahut chhota ho.

## Hal tak pahuncho

### Example 1: das minute ka slot

T = 10 aur acts 4, 3, 5 aur 1 lo. Pehla 4 par aur doosra 7 par khatam hota hai. Teesra 12 par khatam hota, to show ruk jaata hai. Jawab 2 hai, halaanki aakhri act sirf 1 minute ka hai.

**Kyun ye example?** Aakhir ka chhota act us program ke liye jaal hai jo rukne ki jagah skip karta hai.

### Brute force

Har possible ginti k ke liye pehle k acts dobara jodo aur sum check karo. Sum baar-baar banta hai, 1000 acts ke liye karib paanch lakh jod.

### Optimal

Ab tak ke minutes rakho. Agla act padho. Agar used plus uski lambaai T se zyada hai, to `break` se loop chhodo. Warna use used me jodo aur ginti ek badhao. Ginti print karo.

## Code likho

Input padho, `actsBeforeBell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:talent-show-acts-before-bell-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `break` ki jagah `continue` likhna, tab baad ka chhota act ghus jaata hai.

**Kram tay ho to pehli naakaami par ginti khatam.**
