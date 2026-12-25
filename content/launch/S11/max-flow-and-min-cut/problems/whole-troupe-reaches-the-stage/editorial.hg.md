## Samasya

**Wo sabse pehla minute batao jab tak saare dancers per-minute limit wale passages se stage tak pahunch sakein.**

```text
Input   Output
3 2 3   4
1 2 2
2 3 1
```

Aakhri passage me har minute ek dancer ghus sakta hai. Minute 1, 2 aur 3 par ghusne se minute 2, 3 aur 4 par pahunchte hain.

## Samasya samjho

- Limit ek minute me ghusne walon par hai, passage ke total par nahi.
- Rukna free hai aur rooms ki koi limit nahi.
- Koi raasta hi na ho to -1.

> **Note:** Jawab chhota hai: zyada se zyada n + k - 2.

## Hal tak pahuncho

### Example 1: ek chhota patla raasta aur ek lamba chauda

Ek seedha passage har minute 1 dancer leta hai, aur teen passages wala raasta 5. 3 dancers ke liye seedha passage kaafi hai: wo minute 1, 2 aur 3 par pahunchte hain. 10 dancers ke liye minute 3 tak seedhe se 3 aur lambe raaste se 5 aate hain, yaani 8. Minute 4 tak 4 aur 10 ho jaate hain, to jawab 4 hai.

**Kyun ye example?** Sabse achha plan dancers ki ginti par nirbhar karta hai. Ek tay raasta kisi na kisi k ke liye galat hoga.

### Brute force

Har room me kitne dancers khade hain ye rakho aur minute-dar-minute saare moves try karo. States bahut tezi se badhte hain.

### Optimal

Time ko graph ke andar daal do. Har room ka har minute ke liye ek node banao, rukne ke liye room ko agle minute ke usi room se jodo, aur minute t ke u ko minute t + 1 ke v se capacity c ke saath jodo. Is graph ka flow dancers ka timetable hai. Layers ek-ek karke jodo, purana flow rakho, aur flow k hone tak augment karo. Pehla aisa minute jawab hai. Sabse chhote raaste me zyada se zyada n - 1 passages hain aur uske baad har minute kam se kam ek dancer pahunchta hai, to n + k - 2 layers kaafi hain.

## Code likho

Input padho, `minutesToStage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:whole-troupe-reaches-the-stage-run]]

Time complexity O(k · (n + m) · (n + k)) hai aur extra space O((n + m) · (n + k)) hai.

Aam galti: ek hi raasta use karna, ya saade map ke maximum flow se divide karna.

**Jab time maayne rakhe aur limit per minute ho, to har minute ke liye graph copy karo.**
