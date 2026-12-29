## Samasya

**Batao ki ek bill se kitna paisa aata hai, har branch ka aur poori chain ka.**

```text
Input
1
{"days": [{"branch": "Sadar", "bills": 10, "paise": 200000}, {"branch": "Mall Road", "bills": 10, "paise": 300000}, {"branch": "Sadar", "bills": 10, "paise": 220000}, {"branch": "Mall Road", "bills": 10, "paise": 320000}]}

Output
{"branches": {"Mall Road": 31000, "Sadar": 21000}, "chain": 26000}
```

Har row mein 10 bills hain aur dono branches ki do do rows hain, isliye sabka wazan barabar hai. Yahan averages ka average bhi sahi nikal aata hai: 21000, 31000, aur chain ke liye 26000.

## Samasya samjho

- Ek row ek bill nahi hai: wo `bills` jitne bills ki jagah khadi hai.
- Band din na paisa laata hai na bills, isliye kuch nahi badalta.
- Jis group mein bill nahi uska average nahi hota, aur ye 0 hone jaisa nahi hai.

> **Note:** Customer se do jod maango, bane banaye averages nahi: jodon se har average ban sakta hai, sirf averages se koi nahi.

## Hal tak pahuncho

### Example 1: ek kiosk aur ek dukaan

Kiosk 2 bills banata hai, milakar Rs 1,000, aur dukaan 98 bills, milakar Rs 9,000. Unke averages 500 aur lagbhag 92 hain, aur inka beech 296 hai. Saara paisa divide saare bills 10,000 / 100 = 100 hai.

**Kyun ye example?** Zyadatar customers dukaan mein the, aur sachcha average unke paas hi rehna chahiye.

### Brute force

Chain ke liye aur har branch ke liye saari rows phir se padho aur paisa aur bills jodo. Ye sahi hai, par rows har branch ke liye ek baar padhi jaati hain.

### Optimal

Ek hi baar mein har branch ke do jod rakho. Branch ka average uska paisa divide uske bills hai; chain ka average saare paise ka jod divide saare bills ka jod. Har number ke liye rounding ek hi baar, ant mein hoti hai.

## Code likho

Input padho, `average_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case hai aur extra space O(b) hai.

Aam galti: Branches ke round kiye hue averages ko unke bills ka wazan dena. Ye lagbhag sahi hai, aur kuch dinon mein aakhri paisa galat hota hai.

**Averages nahi judte; jod judte hain.**
