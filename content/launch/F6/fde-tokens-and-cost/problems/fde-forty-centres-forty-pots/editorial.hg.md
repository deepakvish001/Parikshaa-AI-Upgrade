## Samasya

**Har centre ko mahine ka ek pot do jo kai calls ek saath chalne par bhi apni limit mein rahe.**

```text
Input
1
{"limits": {"Kota": 100}, "hold": 600, "events": [["start", "c1", "Kota", "2027-01-10T09:00:00Z", 60], ["start", "c2", "Kota", "2027-01-10T09:00:00Z", 60], ["left", "Kota", "2027-01-10T09:00:05Z"], ["finish", "c1", 25], ["start", "c3", "Kota", "2027-01-10T09:00:10Z", 60], ["left", "Kota", "2027-01-10T09:00:11Z"]]}

Output
[true, false, 40, true, 15]
```

60 ki do calls ek hi second mein poochti hain. Pehli 60 hold karti hai, isliye doosri ko 40 dikhta hai aur wo roki jaati hai. Pehli asal mein 25 ki nikli, to phir jagah ban gayi.

## Samasya samjho

- Pot centre aur India ke mahine se milkar banta hai, sirf centre se nahi.
- Call ka record uske hold se zyada der rehna chahiye, kyunki cost baad mein aa sakti hai.
- Har message do baar aa sakta hai, `start` bhi aur `finish` bhi.

> **Note:** Kai servers par check aur hold ek hi jagah ek hi kadam hona chahiye, jaise database mein ek update. Do servers jo pehle padhte aur baad mein likhte hain, wahi purani problem wapas le aate hain.

## Hal tak pahuncho

### Example 1: ek server jo mar gaya

Pot 100, hold 60 second. 80 ki call shuru hoti hai aur uska server mar jaata hai. Ek minute tak sirf 20 bacha hai, phir 100. Uski 70 ki cost phir bhi aa jaaye to 30 bachta hai.

**Kyun ye example?** Isse dikhta hai ki hold ka ant kyun hota hai, aur us ant ke baad bhi cost kyun likhi jaati hai.

### Brute force

Har event likho, aur har sawaal par diary pehli line se padho. Is par bharosa karna aasaan hai, par har sawaal ab tak ka sab kuch padhta hai.

### Optimal

Har pot ke liye likha hua jod aur khule holds rakho, aur har call ke liye uska pot, ya ye nishaan ki wo roki gayi. `left` bahut purane holds hataakar baaki jodta hai. `finish` call se pot dhoondta hai, hold ho to hataata hai, aur cost likhta hai.

## Code likho

Ek `Budgets` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) per event hai aur extra space O(e) hai.

Aam galti: Paisa shuru mein check karna aur sirf ant mein likhna. Ek bachche ke test mein sab perfect hai, aur ek saath bees hon to har call ko wahi paisa dikhta hai.

**Pehle hold karo, baad mein kharch, aur jo kabhi wapas nahi aata use chhod do.**
