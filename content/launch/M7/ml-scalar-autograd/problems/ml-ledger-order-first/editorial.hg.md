## Samasya

**Root jin jin entries se bana un sabki list banao, har ek ek baar aur apne parents ke baad, ek tay visit rule se.**

```text
Input     Output
2         6
6 5       0 4 1 2 3 5
leaf      3
leaf      1 0 2
add 1 0
mul 2 1
tanh 0
add 4 3
3 2
leaf
leaf
mul 1 0
```

Line 5 pehle 4 par bhejti hai, aur 4 ko 0 chahiye. 0 aur 4 ke baad right side aati hai: 1, 2, 3. Line 0 dobara nahi likhi jaati. Root sabse aakhir mein hai.

## Samasya samjho

- Root hamesha list ki aakhri entry hota hai.
- Jo entries root mein nahi lagti wo list mein nahi hain, chahe tape par baad mein hon.
- Kai children wali entry ek hi baar likhi jaati hai, pehli visit par.

> **Note:** Ant se padho to ye list slopes bhejne ka surakshit kram hai: jab kisi entry par pahuncho, uske saare children apna hissa bhej chuke hote hain.

## Hal tak pahuncho

### Example 1: ek chhota ghumaav

Leaf A, B bana A se, C bana A aur B se, root C. C visit karo: uske left parent A ka koi parent nahi, isliye A likho. Phir B: uska parent A maujood hai, isliye B likho. Phir C likho. List hai A, B, C.

**Kyun ye example?** A root ke paas bhi hai aur door bhi. Sirf doori se kram lagana yahan galat ho jaata.

### Brute force

Visit ko khud ko bulane wale function mein likho aur har baar list mein dhoondho. Dhoondhne mein har entry par 50,000 tak dekhna padta hai, kul 2.5 billion, aur lambi chain Python ki call limit tod deti hai.

### Optimal

Jodiyon ka stack rakho: entry aur kya uske parents ho chuke. Upar wali uthao. Ho chuke hon to use likho. Pehle visit ho chuki ho to chhod do. Warna nishaan lagao, use "ho chuke" ke saath wapas rakho, aur upar uske parents rakho, right wala pehle. Set turant batata hai ki visit hui ya nahi. Har entry aur har link ek baar dekha jaata hai.

## Code likho

Input padho, `ledger_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Root se level by level bahar jaana aur list ulat dena. Tab chhote aur lambe dono raaston wala parent apne child ke peeche pahunch jaata hai.

**Ek baar pahuncho, parents ka intezaar karo, phir likho.**
