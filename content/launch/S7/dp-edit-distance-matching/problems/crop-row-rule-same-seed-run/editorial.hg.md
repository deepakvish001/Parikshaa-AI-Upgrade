## Samasya

**Batao ki plan poori qatar dhakta hai ya nahi, jab har star sirf ek kism ki fasal leta hai.**

```text
Input     Output
a*b?*     YES
aaabcdd
```

Plan `a` leta hai, phir star agle `aa`, phir `b`, koi ek paudha `c`, aur aakhri star `dd`. To jawab `YES` hai.

## Samasya samjho

- Star khaali ho sakta hai.
- Ek star ke andar saare paudhe barabar hote hain.
- Do paas-paas stars do fasalein le sakte hain.

> **Note:** Saadha rule, jisme star kuch bhi leta hai, yahan galat jawab deta hai.

## Hal tak pahuncho

### Example 1: do fasalon ke liye do stars

Plan `**x` aur qatar `ppqx` lo. Pehla star `pp` leta hai, doosra `q`, phir `x` milta hai. Sirf `*x` hota to ek star ko `p` aur `q` saath lena padta, to jawab `NO` hota.

**Kyun ye example?** Isse dikhta hai ki stars ki ginti tay karti hai ki wo kitni fasalein dhak sakte hain.

### Brute force

Har star ke liye barabar paudhon ki har lambaai aazmao, phir baaki suljhao. Kai stars aur 1000 barabar paudhon par ye phat jaata hai.

### Optimal

Plan ko ek-ek nishaan padho aur rakho ki qatar ki kaunsi shuruaatein dhaki hain. Letter ya `?` ek kadam aage le jaata hai. Star har dhaki jagah rakhta hai, aur aage bhi daudta hai: tukda ek dhaki jagah ke baad shuru hota hai aur tabhi badhta hai jab agla paudha pichhle ke barabar ho.

## Code likho

Input padho, `followsPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crop-row-rule-same-seed-run-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: fasal badalne par bhi tukde ko chalne dena.

**Agar star ke khaane par shart ho, to table ko pata hona chahiye ki wo kha raha hai.**
