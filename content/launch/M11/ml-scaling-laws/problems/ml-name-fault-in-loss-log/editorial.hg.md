## Samasya

**Run ke smooth kiye losses par chaar niyam order mein lagao, aur uski haalat aur step batao.**

```text
Input               Output
2                   overfits 4
6 2 3 10 1 5        flat 5
90 70 50 40 30 20
95 75 60 58 70 90
6 1 3 10 2 10
80 60 50 50 49 49
82 63 55 54 54 54
```

Case 1 mein sabse achhi validation window step 4 par khatam hoti hai. Baad mein wo ek tihai se zyada badhti hai jabki training sum girta rehta hai, isliye jawab `overfits 4` hai.

## Samasya samjho

- Order zaroori hai. Jo run phat gaya wo `diverged` hai, chahe uska validation pehle hi badh chuka ho.
- Sums kaafi hain: dono taraf `w` se bhaag dene par koi comparison nahi badalta, aur whole numbers mein rounding nahi hoti.
- `-1` pehle hi step se gina jaata hai, par window step `w` se hi banti hai.

> **Note:** Asli tools bhi yahi nishaan dekhte hain, thode naram marks ke saath. `blow`, `gap` aur `gain` chune hue numbers hain, kanoon nahi.

## Hal tak pahuncho

### Example 1: ek run jo jaag jaata hai

w = 1, p = 1, gain 10 aur training losses 50, 49, 30, 29, 29 lo. Fayde hain 50 mein 1, 49 mein 19, 30 mein 1 aur 29 mein 0. Steps 2, 4 aur 5 atke hain, step 3 nahi. 5 par khatam hone wali kataar 4 se shuru hoti hai, isliye jawab `flat 4` hai.

**Kyun ye example?** Step 2 bhi atka tha, par uske baad run phir seekhne laga.

### Brute force

Har window shuru se jodo aur use pichhli saari windows se milao. 50,000 steps par ye ek billion se zyada jod hain.

### Optimal

Ek cumulative sum har window ko do entries ka farq bana deta hai. $T$ ka running minimum pehla niyam saare steps ke liye ek saath tay karta hai. Usse pehle log ko pehle `-1` par kaat do, taaki wo kisi sum mein na jaaye. Pehla sabse chhota $V$ doosra niyam tay karta hai. Teesre ke liye aakhri na atka step dhoondho aur ek aage jao.

## Code likho

Input padho, `name_the_fault` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf validation badhne par overfitting keh dena. Agar training bhi badha, to model ne kuch ratta nahi.

**Pehle smooth karo, phir niyam apne order mein poocho.**
