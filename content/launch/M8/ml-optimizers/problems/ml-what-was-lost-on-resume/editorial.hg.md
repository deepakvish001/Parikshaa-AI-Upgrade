## Samasya

**Gradients aur dobara shuru hone ke baad ke pehle weights se batao ki trainer ki yaad ka kaunsa hissa kho gaya.**

```text
Input                           Output
2                               1 0.40000000
2 1 1 0.1 0.5 0.75 0.00000001   2 2.49999998
2
2
1
1
0.965241
2 1 1 0.1 0.5 0.75 0.00000001
2
2
1
1
0.782758
```

Case 1 mein step bina nuksaan wale ka 0.4 hai, jo sirf khoye m se milta hai; case 2 mein wo 2.5 guna lamba hai, jo sirf khoye v se milta hai.

## Samasya samjho

- Rukne se pehle ke gradients pata hain, isliye step k ke m aur v purane weights ke bina ban sakte hain.
- Counter khud bhi zaroori hai: wahi tay karta hai ki averages kitne correct honge.
- Log round kiya hua hai, isliye sabse paas ki kahani dhoondo, barabari nahi.

> **Note:** Isiliye achhi checkpoint mein poora optimizer hota hai. Galat restart ke baad ka loss kai din tak data ki dikkat jaisa lag sakta hai.

## Hal tak pahuncho

### Example 1: ek weight, rukne se pehle ek step

Rate 0.1, b1 0.5, b2 0.75, gradients 2 aur 2. Bina nuksaan wala step 2 0.1 lamba hai. m kho jaaye to m 1 hai, correct hokar 1 / 0.75 = 1.333, aur v correct hokar 4. Step 0.1 · 1.333 / 2 = 0.0667 hai.

**Kyun ye example?** Barabar gradients par bina nuksaan wala har step 0.1 hai, isliye koi bhi doosri lambai nuksaan batati hai.

### Brute force

Paanchon codes ke liye poora run, weight dar weight, dobara chalao. Ye chalta hai, par wahi pehle k steps paanch baar dohrata hai.

### Optimal

Pehli k rows se m aur v ek baar banao. Har code ke liye khoye hisse khaali karo, counter ko k ya 0 karo, aur `w_stop` se aakhri rows par aage chalo. Saari rows aur weights par log se sabse bada farq rakho, aur sabse chhote farq wala code chuno. Pehle steps ki lambai se hop milta hai.

## Code likho

Input padho, `what_was_lost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((k + s) d) hai aur extra space O(d) hai.

Aam galti: Sirf pehle step ki lambai se faisla karna. Khoya counter use chhota bhi kar sakta hai aur lamba bhi, b1, b2 aur k ke hisaab se.

**Jab mumkin kahaniyan kam hon, to har ek ko dobara chalao aur log ko chunne do.**
