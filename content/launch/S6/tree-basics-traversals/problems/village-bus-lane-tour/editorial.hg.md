## Samasya

**Stops ko aise likho ki har stop apni left side aur right side ke beech aaye.**

```text
Input       Output
5           7 9 4 5 2
5 9 2 7 4
```

Bus left jaati rehti hai jab tak 7 na aaye, jiski left sadak nahi. Phir lautte hue uthati hai: 9, 4, 5 aur aakhir me 2.

## Samasya samjho

- Har number ek stop hai, aur `-1` yaani us side sadak nahi.
- Pehla number panchayat stop hai.
- Har stop se theek ek baar uthaya jaata hai.

> **Note:** Pehla pick up panchayat stop nahi hota. Wo stop hota hai jahan hamesha left jaate hue pahunchte ho.

## Hal tak pahuncho

### Example 1: right mod jo left ghoomta hai

`4 6 1 -1 8` lo. Stop 6 ki left sadak nahi, to 6 pehle. Phir uski right sadak, stop 8. Phir stop 4, phir stop 1. Kram hai 6 8 4 1.

**Kyun ye example?** Bina left sadak wala stop turant uthaya jaata hai, jo niyam ko sabse chhote roop me dikhata hai.

### Brute force

Wait kar rahe stops ka stack rakh kar left side khatam hone par pop kar sakte ho. Ye O(n) hai par haath se galti aasaan hai.

### Optimal

Har stop chahta hai: left side, khud, right side. Ise inorder kehte hain. Code me left child par function call karo, number jodo, phir right child par call karo. Na hone wala child turant lautta hai. Har stop ek baar judta hai.

## Code likho

Input padho, `busStops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-bus-lane-tour-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pahunchte hi value le lena. Wo preorder hai, aur panchayat stop se shuru hota hai.

**Inorder yaani left, node, right.**
