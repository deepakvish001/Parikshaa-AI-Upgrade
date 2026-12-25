## Samasya

**Queue ko group number se kaise lagayein ki ek group ke logon ki baari bani rahe?**

```text
Input     Output
3         bela
amit 2    amit
bela 1    chand
chand 3
```

Groups 2, 1 aur 3 hain, sab alag, isliye group 1 wali bela pehle, phir amit, phir chand.

## Samasya samjho

- Vector pehle se aane ke order mein hai.
- Sirf group ek student ko doosre se aage kar sakta hai.

> **Note:** naam kabhi compare nahi hote.

## Hal tak pahuncho

### Example 1: queue mein mile hue do groups

`tia 2`, `sam 1`, `bo 2`, `raj 1` lo. Group 1 mein sam aur phir raj, kyunki sam raj se pehle aaya. Group 2 mein tia aur phir bo. Jawab hai sam, raj, tia, bo. Naam se lagate to raj sam se pehle aa jaata, jo galat hai.

**Kyun ye example?** dono groups mein aane ka order alphabetical order se alag hai.

### Brute force

Poori queue group 1 ke liye ek baar, group 2 ke liye ek baar, aur 5 tak aise hi dekho aur milte naam print karo. Ye sahi hai, aur yahan tez sirf isliye hai ki groups paanch hi hain.

### Optimal

`std::sort` order ka vaada sirf un items ke beech karta hai jinhe comparator alag maanta hai. Ek group ke do students uske liye barabar hain, to wo unhe kisi bhi tarah rakh sakta hai; lambi queue mein wo sach mein unhe idhar udhar karta hai. `std::stable_sort` wahi arguments leta hai aur zyada vaada karta hai: barabar items jaise the waise rehte hain. To lambda mein sirf group compare karo, `return a.group < b.group;`, aur use `stable_sort` ko do. Aane ka time alag se rakhne ki zaroorat nahi, shuru wala vector use pehle se rakhta hai.

## Code likho

Input padho, `serveOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: chhoti list par sahi dikha isliye `sort` par bharosa kar lena.

**Jab barabar walon ka purana order jawab ka hissa ho, to stable_sort lagao.**
