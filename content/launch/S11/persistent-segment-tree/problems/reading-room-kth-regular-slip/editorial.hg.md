## Samasya

**Parchi l se padhte hue wo parchi batao jahan k-th reader doosri baar dikhta hai.**

```text
Input             Output
8 6               3
5 2 5 2 7 5 7 2   7
1 1               4
1 3               7
2 1               -1
4 1               -1
4 3
6 1
```

Parchi 2 se parchiyan 2 5 2 7 5 7 2 hain, to reader 2 sabse pehle do baar aata hai, parchi 4 par.

## Samasya samjho

- Har sawaal pehle ki parchiyon ko jaane bina shuru hota hai.
- Reader ek hi baar gina jaata hai, l se uski doosri parchi par.
- Jawab parchi ka number hai, ginti nahi.

> **Note:** Poori line ke liye ek baar doosri parchiyan mark karna kaafi nahi. l se doosri parchi l par tiki hai.

## Hal tak pahuncho

### Example 1: shuruaat ek aage khiskana

1 7 1 7 1 lo. Parchi 1 se doosri parchiyan 3 aur 4 hain. Parchi 2 se wo 4 (reader 7) aur 5 (reader 1) hain. Reader 1 ka nishaan parchi 3 se 5 par gaya.

**Kyun ye example?** Isse theek dikhta hai ki l ke left jaane par kaun se nishaan badalte hain.

### Brute force

Har sawaal ke liye l se scan karke gino. Ye 1.2 billion tak parchi padhna hai.

### Optimal

l fix karo aur har reader ki l se doosri parchi par 1 rakho. Jawab k-th 1 ki jagah hai. l = n se 1 tak chalo. Parchi l judne par uske reader ki l ke baad wali agli parchi doosri ban jaati hai, to wahan nishaan lagao. Uske baad wali parchi par pehle nishaan tha, use hatao. Ye do updates hain, aur persistent segment tree har l ka version rakhta hai. Sawaal version l me utarta hai aur jab left aadhe me kam se kam k nishaan hon to left jaata hai.

## Code likho

Input padho, `regularSlip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reading-room-kth-regular-slip-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: purana nishaan hatana bhool jaana.

**Har left end ka ek version, ek sweep ko kisi bhi shuruaat ke jawab bana deta hai.**
