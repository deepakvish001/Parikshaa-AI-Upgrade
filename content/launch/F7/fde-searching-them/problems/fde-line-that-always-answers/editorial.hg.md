## Samasya

**Wo score dhoondho jahan se jawab dena apne risk ke laayak hai, aur uske neeche chup raho.**

```text
Input
2
{"marked": [[80, true], [40, false], [60, true], [20, false]], "wrong_cost": 5, "miss_cost": 1, "asks": [[["CYC/2", 30], ["PEN/14", 75]], [["PON/7", 45]]], "most": 3}
{"marked": [], "wrong_cost": 5, "miss_cost": 1, "asks": [[["PEN/14", 90]]], "most": 3}

Output
{"bar": 60, "cost": 0, "replies": [["PEN/14"], []]}
{"bar": null, "cost": 0, "replies": [[]]}
```

Good calls 80 aur 60 ki hain, baaki 40 aur 20 ki. Bar 60 unhe bina kisi cost ke alag karta hai, aur 45 wali nayi call ko kuch nahi milta.

## Samasya samjho

- Bar `>=` se milaya jaata hai, marked calls par bhi aur nayi par bhi.
- Ek hi score wali do calls mein fark nahi kiya ja sakta.
- `null` asli jawab hai: ye search abhi bolne ke laayak nahi.

> **Note:** Dono keemat customer se aati hain. Poocho: "Ek caller galat niyam sune, iske badle kitne callers ko khaali lautana chalega?"

## Hal tak pahuncho

### Example 1: marked calls 90 good, 70 good nahi, 60 good, 60 good

Galat jawab ki keemat 2, miss ki 1. Kabhi jawab na dene ki cost 3 hai. Bar 90 ki cost 2. Bar 70 galat wali ko andar laata hai: 4. Bar 60 dono good calls ko ek saath laata hai: 2. Bars 90 aur 60 barabar hain, isliye 90 rehta hai.

**Kyun ye example?** Ye dikhata hai ki cost ghatti, badhti aur phir ghatti hai, isliye pehli badhat par ruk nahi sakte.

### Brute force

Har bar try karo aur har baar saari marked calls ki keemat jodo. Saaf hai, aur quadratic.

### Optimal

Kabhi jawab na dene se shuru karo: cost saari misses hai. Phir alag alag scores se neeche jao. Ek score ki saari calls ek saath judti hain: good wali ek miss hatati hai, doosri ek galat jawab jodti hai. Cost sach mein kam ho tabhi bar badlo. Phir naye results filter, sort aur cut karo.

## Code likho

Input padho, `answer_or_admit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m + r log r) per case, with m marked calls and r results hai aur extra space O(m) hai.

Aam galti: Bar ko andaaze se rakhna, jaise 0.7. Model ke agle badlaav ke baad scores khisak jaate hain, aur kisi ko nahi pata 0.7 ka matlab kya tha.

**"Kuch bhi kaafi achha nahi" bhi ek jawab hai, aur marked calls batati hain ki use kab dena hai.**
