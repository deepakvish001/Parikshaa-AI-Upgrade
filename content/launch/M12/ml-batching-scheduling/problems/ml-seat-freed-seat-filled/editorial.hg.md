## Samasya

**`b` slots bharne ke do tareekon ke liye, har request ke khatam hone ka step aur slots ke use ka hissa nikalo.**

```text
Input   Output
1       1 4 7
3 2     1 4 4
0 0 0   0.571429 1.000000
1 4 3
```

Pehli request ka slot step 1 ke baad free hai. Group use step 5 tak khaali rakhta hai, slot dar slot use step 2 mein bhar deta hai.

## Samasya samjho

- Step s ke ant mein aane ka matlab step s + 1 se chal sakna hai.
- Group `b` se kam requests ke saath bhi shuru ho sakta hai; baad mein aane wali agle group ka intezaar karti hain.
- Use mein aakhri token se pehle ke khaali steps bhi gine jaate hain.

> **Note:** Asli server ko nayi request ka prompt bhi padhna padta hai, jo is simulation mein nahi hai.

## Hal tak pahuncho

### Example 1: der se aaya mehmaan

Do slots, arrivals 0, 1, 1 aur needs 3, 2, 2. Group mein pehli akeli steps 1 se 3 mein chalti hai, baaki 4 aur 5 mein: ant 3, 5, 5. Slot dar slot mein doosri step 1 ke baad aati hai aur 3 mein khatam. Teesri step 3 ke baad aati hai aur 5 mein khatam.

**Kyun ye example?** Pehla group ek hi request se shuru hota hai jabki do slots khaali hain.

### Brute force

Har step chalao aur har slot chhuo. Ek slot aur 30,000 requests par ye karodon steps hain.

### Optimal

Entries ke beech kuch tay nahi hota, isliye sirf entries nikalo. Group apne pehle arrival aur pichhle group ke ant mein se baad wale par aata hai; binary search batati hai kaun aa chuka. Slot dar slot ke liye slots ke free steps heap mein rakho: har request sabse chhota leti hai, ya apna arrival agar wo baad mein ho. Requests kram mein aati hain, isliye rule theek yahi hai.

## Code likho

Input padho, `two_ways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n + b) hai.

Aam galti: Group shuru karne se pehle `b` requests ka intezaar karna. Rule unhi ko leta hai jo aa chuki hain.

**Sabse lambi request group mein sabko rokti hai, warna sirf apna slot.**
