## Samasya

**Har chauraahon ke jode ke liye wo pehla din batao jab dono courier mil sakein.**

```text
Input   Output
4 4 3   2
1 2     4
2 3     0
3 4
1 3
1 3
1 2
2 2
```

Din 2 ke baad 1 aur 3 do sadak door hain. 1 aur 2 ko wo odd loop chahiye jo din 4 par banta hai.

## Samasya samjho

- Dono courier har minute chalte hain.
- Sadkein input ke kram me khulti hain, ek din me ek.
- `a = b` par 0, aur koi din na chale to `-1`.

> **Note:** `k` minute baad mulaqat dono rides ko jodkar `2k` sadkon ki ek walk banati hai. To `a` se `b` tak even length ki walk chahiye.

## Hal tak pahuncho

### Example 1: der se aane wala triangle

Din: 1-2, 3-4, 4-5, 5-3, 2-3. Jodi 1, 2 ek sadak door hai. Hissa 3, 4, 5 me odd loop din 4 se hai, par wo 1 aur 2 se din 5 par judta hai. To jawab 5 hai.

**Kyun ye example?** Odd loop kaam aane se pehle hi maujood tha.

### Brute force

Har sawaal ke liye din-din sadkein jodo aur (chauraaha, parity) states search karo. Ye karib `10^14` steps hain.

### Optimal

Even walk tab hoti hai jab `a` aur `b` jude hon aur ya to ek rang ke hon ya unke hisse me odd loop ho. Groups ko size se jodo, path compression ke bina, to har raasta chhota rehta hai. Link apna din aur rang palatne ki baat rakhta hai; root wo din rakhta hai jab uska group pehli baar odd hua. Sawaal me pehle wale link wale node ko upar chadhao jab tak dono milein. Aakhri din judne ka din hai, aur flips rang dete hain. Rang alag hon to tab tak chadho jab tak kisi node par odd din na mile; jawab us din aur us node par pahunchne ke din me se bada hai.

## Code likho

Input padho, `meetingDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-riders-meet-in-step-run]]

Time complexity O((m + q) · log n) hai aur extra space O(n) hai.

Aam galti: aakhri root ka odd din padhna. Chhota group bahut pehle odd ho chuka ho sakta hai.

**Bina compression wala union-find itihaas yaad rakhta hai.**
