## Samasya

**Bikhre hue sign-in se har department ki ek sorted row kaise banayein?**

```text
Input         Output
4             cam 2 om zoya
light ravi    light 2 meena ravi
cam om
light meena
cam zoya
```

Chaar entries sort hone par `(cam, om)`, `(cam, zoya)`, `(light, meena)`, `(light, ravi)` banti hain. Pehli do se `cam` wali row aur aakhri do se `light` wali row banti hai.

## Samasya samjho

- Rows department ke order mein hain, aur har row ke andar naam order mein.
- Repeat hua naam sach mein doosra insaan hai, isliye kuch bhi hataana nahi hai.

> **Note:** tuples compare karne par pehla field aur phir doosra field dekha jaata hai.

## Hal tak pahuncho

### Example 1: ek department do jagah bata hua

`art z`, `set k`, `art b` lo. Bina sort kiye `groupby` ko teen blocks dikhte hain: `art`, `set`, `art`, aur `art` ki do rows ban jaati hain. Sort ke baad pairs `art b`, `art z`, `set k` hain. Ab `groupby` ko do blocks dikhte hain aur `art 2 b z` aur `set 1 k` print hota hai.

**Kyun ye example?** dono `art` entries input mein door hain, aur akela `groupby` yahi par galti karta hai.

### Brute force

Department ke naam ikatthe karo, aur har ek ke liye saari entries dekh kar mile naam sort karo. `d` departments ho to list `d` baar padhi jaati hai, jo tab slow hai jab lagbhag har entry ka apna department ho.

### Optimal

Ek `sorted(entries)` pehle department se aur phir naam se order karta hai, to answer ke dono order ek saath ho jaate hain. Phir pehle field ko key bana kar `groupby` har department ko sirf ek baar deta hai, uske pairs ke iterator ke saath. Us iterator se turant naamon ki list bana lo, kyunki loop agle group par jaate hi wo khatam ho jaata hai. Phir department, length aur naam jod do.

## Code likho

Input padho, `call_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bina sort kiye data par `groupby` chalana; wo poori list se same keys ikattha nahi karta, sirf wahan kaat-ta hai jahan key badalti hai.

**Key se sort karo, phir usi key se group karo.**
