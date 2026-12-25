## Samasya

**Book har slot uske pehle player ko kaise de, baaki ke liye `free` bole, aur slot phir se khali bhi kare?**

```text
Input           Output
4               asha 1
1 book 5 asha   asha 1
1 book 5 ravi   asha 1
1 who 5         true 0
1 cancel 5
```

Slot 5 pehle asha book karti hai. Ravi wali call kuch nahi badalti aur jawab ab bhi asha hai. Cancel ke baad koi slot liya hua nahi hai, to ginti 0 hai.

## Samasya samjho

- Key slot number hai aur value uska holder.
- Khali slot wo hai jiski map mein koi key nahi.
- Do grounds do objects hain, do alag maps ke saath.

> **Note:** `book` call ke baad wala holder return karta hai, wo naya naam bhi ho sakta hai aur purana bhi.

## Hal tak pahuncho

### Example 1: cancel karke dobara book

Slot 8 kiran ke liye book karo: key nahi hai, to likhi jaati hai aur jawab kiran hai. Slot 8 dev ke liye book karo: key hai, kuch nahi badalta, jawab kiran. Slot 8 cancel karo: `remove` kiran deta hai, jo `null` nahi hai, to jawab `true`. Ab slot 8 dev ke liye book karo: key phir se gayab hai, to dev ko milta hai.

**Kyun ye example?** isse dikhta hai ki cancel ko key hataani hi padegi, warna dev ko slot kabhi nahi milta.

### Brute force

Pairs ki list rakho aur har command par use poora dekho. 20000 bookings aur 20000 commands par crore-on pairs padhne padte hain.

### Optimal

`HashMap<Integer, String>` slot ko lagbhag constant time mein dhoondh leta hai. `putIfAbsent` naam tabhi likhta hai jab slot ka koi holder na ho, isliye pehli booking bani rehti hai. Phir `get` holder padhta hai. Dhyaan do ki `putIfAbsent` khud purani value return karta hai, jo naye slot ke liye `null` hai, isliye use seedha return mat karo. `getOrDefault` bina kuch jode `free` bolta hai. `remove` purani value ya `null` deta hai, aur `size` liye hue slots ki ginti hai.

## Code likho

Ek `SlotBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `book` mein `put` use karna; phir doosra player chupchaap pehle ki jagah le leta hai.

**Pehle maalik ko `putIfAbsent` se bachao, aur khali karne ke liye key `remove` karo.**
