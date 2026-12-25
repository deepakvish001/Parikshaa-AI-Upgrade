## Samasya

**Har tractor ke liye gino ki `1` se `H` tak kitni lambai ke kaam par wo book hota hai.**

```text
Input    Output
3 10     3 7 0
0 50
100 20
400 5
```

Keematein `50h`, `100 + 20h` aur `400 + 5h` hain. Doosra pehle ko 4 ghante se harata hai, to tractor 1 ko 3 lambai milti hain. Teesra doosre ko sirf 20 ghante se harata hai, to tractor 2 ko baaki 7.

## Samasya samjho

- Har tractor ek line hai: fee 0 par uski unchai hai aur rate uski slope.
- Sirf poore `h` ginte hain, to 3.33 par crossing ka matlab badlav 4 par hai.
- Theek crossing par kam dhalaan wali line tie jeetti hai.

> **Note:** Aisa bhi ho sakta hai ki tractor kisi bhi lambai par best na ho, chahe do poore numbers ke beech wo best ho.

## Hal tak pahuncho

### Example 1: ek tractor jo sirf ek lambai jeetta hai

`0 + 10h`, `24 + 5h` aur `50 + 0h` lo. Doosra pehle ko `ceil(24/5) = 5` se harata hai. Teesra doosre ko `ceil(26/5) = 6` se. To doosra sirf lambai 5 jeetta hai.

**Kyun ye example?** Uska block size ek ka hai. 24 ki jagah fee 25 ho to dono badlav 5 par aate aur block khali hota.

### Brute force

Har lambai aur har tractor try karo. `H` 10^12 tak hai, to ye kabhi khatam nahi hoga. Tractors ke har jode ko milana behtar hai, par 40000 tractors par ye bhi ek billion se zyada checks hain.

### Optimal

Kam dhalaan wali line ek baar sasti ho gayi to lambe kaam par hamesha sasti rehti hai. Isliye bade rate se chhote rate tak winners bayein se daayein blocks lete hain. Winners ka stack aur unki pehli lambai rakho. Naye tractor ke liye wo pehli lambai nikaalo jahan wo top wale se bura nahi. Agar wo top ke start ke baad nahi hai, to top ka block khali hai: use pop karo aur dohrao. Jiska rate top ke barabar hai use chhod do, wo kabhi behtar nahi. `H` ke aage wala start push mat karo. Starts ke beech ke gap hi block size hain.

## Code likho

Input padho, `hoursWon` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tractor-wins-how-many-job-hour-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Seedha integer division lagana. Wo zero ki taraf ya neeche round karta hai, jabki badlav ko upar round chahiye.

**Envelope ko integers ke blocks me badlo, to har tie floor ya ceil ka sawaal ban jaata hai.**
