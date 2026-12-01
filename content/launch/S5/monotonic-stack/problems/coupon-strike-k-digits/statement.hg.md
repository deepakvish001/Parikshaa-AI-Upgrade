Holi ke mele me Gupta Mithai Bhandar har customer ko ek coupon deta hai jis par digits ka ek lamba code `s` hai. Dukaandaar kehta hai: "Apne pen se theek `k` digits kaat do. Jo digits bachte hain, left se right padhne par ek number banate hain. Wo number jitna **chhota**, tumhara discount utna bada."

Tum koi bhi `k` digits kaat sakte ho, par baaki digits hila nahi sakte: wo apne order me rehte hain. Agar bache digits zeros se shuru hon, to wo zeros nahi gine jaate (`0200` number `200` hai). Agar tum har digit kaat do, ya sirf zeros bachen, to number `0` hai.

Jaise, `52817` me `k = 2` ke saath `5` aur `8` kaatne se `217` bachta hai, aur koi doosra chunaav isse chhota number nahi deta.

**Har coupon ke liye sabse chhota number print karo jo mil sakta hai, bina leading zeros ke.**

Ek function `smallestAfterStrike(s, k)` likho (Python aur C me: `smallest_after_strike`) jo use string ke roop me lautaye. **Rakhe hue digits ka stack** use karo: ek baar me ek digit kaatna, har baar shuru se scan karke, tab bahut slow hai jab `s` me `2 · 10^5` digits hon.
