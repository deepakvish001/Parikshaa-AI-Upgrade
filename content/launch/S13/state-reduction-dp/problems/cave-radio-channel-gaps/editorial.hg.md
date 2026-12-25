## Samasya

**Har cave ko channel do taaki jude caves apna gap rakhein aur total power sabse kam ho.**

```text
Input       Output
5           39
1 3 7 9 4
1 2 3
1 3 3
2 4 2
3 5 1
```

Cave 1 ko har channel ke liye sirf 1 unit chahiye, to wo channel 6 tak jaata hai. Zyada power wale caves 3 aur 4 channel 1 par rehte hain. Total 39 hai.

## Samasya samjho

- Niyam sirf tunnel se jude caves ke liye hai.
- Gap kam se kam farak hai: zyada farak theek hai.
- Channels ki upar koi seema nahi, to seema tumhe khud nikaalni hai.

> **Note:** Gaps ka jod seemit hai, har channel nahi.

## Hal tak pahuncho

### Example 1: ek star

Cave 1 (power 1) cave 2 (power 5, gap 2) aur cave 3 (power 5, gap 1) se juda hai. Cave 1 ko 1 + 3 + 1 = 5 channels lag sakte hain. Agar caves 2 aur 3 channel 1 lete hain, to cave 1 channel 3 leta hai. Total 5 + 5 + 3 = 13 hai.

**Kyun ye example?** Seema 5 safe hai, aur best plan usse neeche rehta hai.

### Brute force

Har cave ke liye ek safe limit tak saare channels lo. Limit 200000 ho sakti hai, to 40000 caves me 8 · 10^9 cells bante hain.

### Optimal

Best plan me koi cave neeche ke channel par nahi ja sakta. To har neeche ka channel kisi padosi ne block kiya hai, aur ek tunnel zyada se zyada `2 * gap - 1` channels block karti hai. Saare caves ki lists me milakar karib `4 * G` cells hain, jahan `G` gaps ka jod hai. `s` channels wala child parent ke sirf pehle `s + gap - 1` channels badalta hai. Upar ke channels par wo apni sabse chhoti value leta hai, jo ek baar judti hai.

## Code likho

Input padho, `leastPower` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cave-radio-channel-gaps-run]]

Time complexity O(n + G), G is the sum of the gaps hai aur extra space O(n + G) hai.

Aam galti: har child ke liye parent ki poori list theek karna. Star me iska kharcha square ho jaata hai.

**Har state ko utna hi rakho jitna padosi block kar sakte hain, phir jod lagao.**
