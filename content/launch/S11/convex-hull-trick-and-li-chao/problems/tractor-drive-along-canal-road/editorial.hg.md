## Samasya

**Har kisan ke liye sabse sasta tractor dhoondo, jab khet tak ka safar bhi tractor ke apne hourly rate se billing me aata hai.**

```text
Input      Output
3 4        150 80 410 350
0 100 10
10 20 30
20 200 5
2 3
11 1
18 40
5 20
```

Kilometre 2 wala kisan 1 kilometre 0 ke tractor se 150 deta hai. Kisan 3 ka kaam 40 ghante ka hai, to fee zyada hone par bhi kam rate 5 jeetta hai.

## Samasya samjho

- Safar me `|x[i] - p[j]|` ghante lagte hain aur unka paisa kaam ki tarah lagta hai.
- Har kisan ka jawab alag se hai.
- Ek hi tractor kai kisanon ke liye best ho sakta hai.

> **Note:** Sirf absolute value kharch ko seedhi line banne se rokti hai. Tractor kis side par hai, ye pata hote hi wo hat jaati hai.

## Hal tak pahuncho

### Example 1: ek sadak, dono sides

Km 2 par fee 6 aur rate 3 wala tractor, aur km 7 par 4 ghante wala kisan. Line `(6 - 6) + 3 * t` hai aur `t = 4 + 7 = 11`, to 33. Seedha nikalo: `6 + 3 * (4 + 5) = 33`. Dono barabar.

**Kyun ye example?** Isse dikhta hai ki tractor ki position intercept me chali jaati hai, aur kisan ki jagah query point me.

### Brute force

Har kisan ke liye har tractor try karo. Dono 20000 hon to 400 million baar kharch nikalna padta hai, bahut slow.

### Optimal

`x ≤ p` wale tractors ka kharch `(fee - rate*x) + rate*(h + p)` hai. To har tractor slope `rate` wali line hai, aur kisan `t = h + p` par poochta hai. Dono ko position se sort karo. Kisanon par chalo, pehle har wo tractor Li Chao tree me daalo jo kisan ke aage nahi hai, phir `t` par poochho. Tree sorted query points par banta hai. Doosri side ke liye har position ko negative kar do aur wahi sweep chalao. Jawab dono me se chhota hai.

## Code likho

Input padho, `hireCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tractor-drive-along-canal-road-run]]

Time complexity O((n + q) log (n + q)) hai aur extra space O(n + q) hai.

Aam galti: ye sochna ki sirf khet ke paas wale tractor matter karte hain. Bahut kam rate aur fee wala door ka tractor bhi sabse sasta ho sakta hai, aur paas wala mehenga.

**Absolute value aksar do one-sided sweeps ban jaati hai.**
