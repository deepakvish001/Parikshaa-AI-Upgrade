## Samasya

**Zyada se zyada ek number badlo taaki nurse 1 ka alert zyada se zyada nurses tak pahunche.**

```text
Input             Output
8                 6
2 3 2 5 1 7 6 6
```

Abhi nurses 1, 2, 3 ko pata chalta hai. Bahar ki chain `8, 6, 7` sabse lambi hai, to nurse 3, 8 ko call kare aur chhe nurses ko pata chalta hai.

## Samasya samjho

- Har nurse ki theek ek agli nurse hai, to har chain aakhir me ek ring me ghoomti hai.
- Marked nurses wo hain jahan tak aaj nurse 1 se alert jaata hai.
- Badla hua number tabhi kaam ka hai jab wo kisi marked nurse ka ho.

> **Note:** Agar aakhri marked nurse ka number badlein to poori purani chain bachti hai. Pehle wali kisi ka badlo to kuch hissa hi chhoot sakta hai, aur jo milta hai wo bahar ki chain ya chhoote hisse me hi hota hai.

## Hal tak pahuncho

### Example 1: chain me girne wali branch

Nurses 1 aur 2 ek doosre ko call karein, nurse 3, 1 ko, aur nurse 4, 3 ko. Sirf 1 aur 2 ko pata chalta hai. Nurse 2 se 4 ko call karwao: tab 4 aur 3 sunte hain, aur 3, 1 ko call karti hai jise pata hai. Chaar nurses ko pata chalta hai.

**Kyun ye example?** Nayi nurses purani chain me gir sakti hain. Sirf alag groups dekhne se wo chhoot jaati hain.

### Brute force

Nurse aur naye number ke saare pairs try karo, aur har baar nurse 1 se chalo. Ye cubic hai, sirf bahut chhote input ke liye.

### Optimal

Nurse 1 se walk mark karo. Har doosri nurse ke liye uske numbers follow karo jab tak koi marked nurse ya isi walk ki nurse na mile. Path yaad rakho. Nayi ring bani ho to ring ke har member ko ring ka size do. Phir path par peeche aate hue har nurse ko agli se ek zyada do; marked nurse ka value 0 hai. Har nurse ek hi baar solve hoti hai. Jawab marked ginti plus sabse badi value hai.

## Code likho

Input padho, `mostInformed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-phone-number-to-correct-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har nurse se dobara walk karna, jo ek lambi branch par quadratic hai.

**Har node ka ek hi next ho to pehle tay karo kaunsi edge badalni hai, phir walk lengths yaad rakho.**
