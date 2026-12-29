## Samasya

**Hospital ki apni settings common ke upar rakho, common ko badle bina.**

```text
Input
1
{"common": {"title": "Ward", "closes": 21}, "hospitals": [{"name": "Salem", "own": {"title": "Salem", "closes": 18}}, {"name": "Erode", "own": {"sound": false}}]}

Output
{"common": {"closes": 21, "title": "Ward"}, "hospitals": {"Erode": {"closes": 21, "sound": false, "title": "Ward"}, "Salem": {"closes": 18, "title": "Salem"}}}
```

Salem ko uska title aur time milta hai. Erode ki file dono ka naam nahi leti, isliye use `Ward` aur 21 milte hain.

## Samasya samjho

- Function usi `common` object ke saath kai baar call hota hai.
- Results aakhir mein print hote hain, isliye baad ka badlaav pehle ka result bhi bigaad deta hai.
- `common` bhi print hota hai: wo shuru jaisa hi dikhna chahiye.

> **Note:** Har call ke shuru mein `common` ki deep copy lena bhi sahi repair hai; bas wo zaroorat se zyada copy karta hai.

## Hal tak pahuncho

### Example 1: do hospitals aur ek section

Common hai `{"lab": {"port": 1}}`. Theni port ko 2 karta hai. Purana code shared section kholta hai aur usme 2 likh deta hai. Tenkasi kuch set nahi karta aur use 2 milta hai. Section ke liye naya dict ho to Theni ke result mein 2 hota hai aur shared wala 1 par rehta hai.

**Kyun ye example?** Ek hi section dikha deta hai ki sirf bahar wale dict ki copy kaafi nahi.

### Brute force

Dono files ko paths aur values ki list banao, hospital ke paths common walon ki jagah lein, aur naya tree banao. Kuch shared nahi, isliye kuch leak nahi hota; bas code aur kadam zyada hain.

### Optimal

`dict(common)` se shuru karo. Jinki value `None` hai wo naam hatao. Section ho to dono sections par function call karo aur jo naya dict mile use rakho. Baaki sab naye dict mein likha jaata hai.

## Code likho

Input padho, `settings_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h * s) per case, h hospitals and s settings hai aur extra space O(h * s) hai.

Aam galti: `full = dict(common)` likhkar `full["lab"]["port"]` badalna. Bahar ka dict naya hai, andar ka section wahi purana hai.

**"Akele chalta hai, doosre ke baad nahi" ka matlab lagbhag hamesha yahi hota hai ki kuch shared hai.**
