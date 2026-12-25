## Samasya

**Zyada se zyada arrows hatao, par har station ab bhi wahan tak pahunche jahan pehle pahunchta tha.**

```text
Input     Output
6 2 4     2
3 1 2 3
3 4 5 6
1 4
1 5
5 3
4 3
```

Arrow 1 se 5 ka detour 1, 4, 5 hai, aur arrow 4 se 3 ka detour 4, 5, 3. Kisi aur arrow ka detour nahi, to 2 arrows hat sakte hain.

## Samasya samjho

- Line ke arrows aur walkways barabar hain: dono tarah ke arrows hat sakte hain.
- Walkway same line ke do stations ko bhi jod sakta hai.
- Har station theek ek line par hai, aur zyada se zyada 20 lines hain.

> **Note:** Agar koi station line ki place 3 tak pahunchta hai, to place 4, 5 aur aage bhi pahunchta hai. Isliye har line ke liye ek number us line ki poori baat bata deta hai.

## Hal tak pahuncho

### Example 1: line ka ek arrow jo hat sakta hai

Line 1, 2 aur akela station 3 lo, walkways 1 se 3 aur 3 se 2. Line ke arrow 1 se 2 ka detour 1, 3, 2 hai. Dono walkways zaroori hain. Jawab 1 hai.

**Kyun ye example?** Mann karta hai ki sirf walkways dekhein, par yahan sirf line ka arrow faltu hai.

### Brute force

Har arrow ke liye uske bina poori metro me search karo. 90000 arrows aur 40000 stations ki search me ye billions of steps hain.

### Optimal

Ek arrow `u` se `v` lo jiska detour hai. Koi raasta wapas nahi aata, to uske detour ko kabhi aisa arrow nahi chahiye jise khud `u` se `v` chahiye. Isliye detour wale saare arrows ek saath hat sakte hain, aur hume bas unhe ginna hai. Travel order me peeche se chalo. Station `u` ke arrows ko unke ends ke travel order me dekho: `v` ka detour aise end se shuru hota hai jo `v` se pehle aata hai. Agar `u` ki table `v` ki line par `v` ki place ya usse pehle ki place dikhati hai, to arrow faltu hai. Nahi to `v` ki table ko `u` ki table me mila do.

## Code likho

Input padho, `spareHops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hops-the-metro-map-can-drop-run]]

Time complexity O((n + m) · k) hai aur extra space O(n · k + m) hai.

Aam galti: `u` ke arrows ko input ke order me lena. Detour kisi baad wale arrow se shuru ho sakta hai.

**Bina cycle wale graph me faltu arrows ek doosre par nirbhar nahi hote, aur thodi si chains reachability ko chhoti table bana deti hain.**
