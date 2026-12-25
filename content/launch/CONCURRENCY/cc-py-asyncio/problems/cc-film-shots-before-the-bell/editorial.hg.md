## Samasya

**Ek saath zyada se zyada `k` shots kaise chalayein, failures jhelein aur bell set hote hi saaf tareeke se rukein?**

```text
Input    Output
4 2 3    entries 10 cut cut never
2 0 10   peak 2
5 0 20   busy 0 end 3
4 0 30
1 0 40
```

Shot 0 bell se pehle 10 return karta hai. Shots 1 aur 2 time 3 par chal rahe hain, isliye dono cut. Shot 3 camera ka wait kar raha tha aur kabhi shuru nahi hota.

## Samasya samjho

- Failure sirf apna shot khatam karta hai.
- Bell chal rahe aur waiting dono shots rokti hai.
- Return ka matlab hai koi camera use mein nahi.

> **Note:** end time dikhata hai ki tumne bina zaroorat bell ka wait nahi kiya.

## Hal tak pahuncho

### Example 1: ek camera

Ek camera lo, takes 2 aur 4 ke, aur bell 3 par. Shot 0 time 0 se 2 tak chalta hai aur apna number return karta hai. Shot 1 time 2 par shuru hota hai. Time 3 par bell tumhare function ko jagati hai, jo task cancel karta hai. `take` apna camera `finally` mein chhodta hai, aur tabhi tum return karte ho. Entries number aur `cut` hain.

**Kyun ye example?** isme ek poora aur ek beech mein ruka shot hai.

### Brute force

Agar har duration pata hoti to har start nikaal kar bell se mila sakte the. Tumhare function ko wo pata nahi, isliye events par react karna padta hai.

### Optimal

List ko `never` se bharo. Har shot ek task hai jo semaphore mein jaata hai, `cut` mark karta hai, phir result ya `spoiled` rakhta hai. Tasks ko gather karo, aur `asyncio.wait` se us gather ya `bell.wait()` mein se pehle ka wait karo. Bell pehle aaye to har task cancel karo. Gather ko await karo taaki har `finally` poora ho jaaye, aur bell waiter ko cancel karo. Kuch bhi shuru karne se pehle `bell.is_set()` dekho.

## Code likho

Input padho, `shoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: cancel karke turant return karna, ya sirf chal rahe tasks cancel karna, jisse waiting wala khaali camera pakad leta hai.

**Cancel sirf request hai: task sach mein khatam hua ye jaanne ke liye use await karo.**
