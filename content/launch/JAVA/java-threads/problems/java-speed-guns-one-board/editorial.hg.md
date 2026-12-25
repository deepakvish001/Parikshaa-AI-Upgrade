## Samasya

**Kai threads bina lock ke ek board par sabse badi speed kaise rakhein?**

```text
Input             Output
4                 120
1 120             150
2 3 135 150 128   0
3                 99
2 2 99 98
```

Akeli report board par 120 likhti hai. 135, 150 aur 128 mein sabse badi 150 hai, pehle koi bhi likhe. Reset ke baad 99 aur 98 ka rush 99 chhodta hai.

## Samasya samjho

- Sirf sabse badi value poochhi hai, isliye answer guns ke order par nahi tikta.
- Padhne aur likhne ke beech ka pause pakka karta hai ki rush ki saari guns ek hi purani value padhein.

> **Note:** `AtomicInteger` ki har akeli call safe hai, par lagaataar do calls ek step nahi hain.

## Hal tak pahuncho

### Example 1: do guns ek saath

Board 100 dikhata hai. 130 aur 120 wali guns dono 100 padhti hain. 120 wali pehle likhti hai. Phir 130 `compareAndSet(100, 130)` try karti hai, jo fail hota hai kyunki board par 120 hai. Wo dobara padhti hai, dekhti hai ki 130 abhi bhi badi hai, aur likh deti hai.

**Kyun ye example?** fail hui koshish ko dohrana hai, bhoolna nahi.

### Brute force

Saari speeds store karke sabse badi dhoondo. Sahi hai, par 60000 reports par sirf dhoondna hi arbon steps hai.

### Optimal

Value ko `old` mein padho. Speed badi nahi to return. Warna `compareAndSet(old, speed)` call karo, jo board tabhi badalta hai jab us par abhi bhi `old` ho. False aaye to kisi aur thread ne board badla hai, to loop phir se chalao. Har failure ka matlab kisi aur thread ne kaam aage badhaya, isliye loop khatam hota hai.

## Code likho

Ek `SpeedBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `get` ke baad `set` se likhna, ya `compareAndSet` ek baar call karke result ignore karna.

**Padho, tay karo, compare-and-set karo, aur fail ho to phir try karo.**
