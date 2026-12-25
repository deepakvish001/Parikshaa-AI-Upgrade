## Samasya

**Hatane se pehle aur har hatane ke baad linked groups ke andar slip aur folder ke matches gino.**

```text
Input         Output
5 3 2         19 13 8
1 1 1 2 2
3 -2 4 -1 5
1 2
4 5
2 3
```

Jo tube lagi rehti hai wo 2-3 hai. Tube 4-5 wapas lagane se 5 matches judte hain, aur tube 1-2 wapas lagane se 3 folders 2 slips se milte hain, 6 aur. To jawab 19, 13, 8 padhe jaate hain.

## Samasya samjho

- Tube `i`, jahan `i ≤ d`, day `i` ke baad nahi rehti.
- Sirf barabar subjects match karte hain, aur sirf ek linked group ke andar.
- Output kaam shuru hone se pehle ki halat se shuru hota hai.

> **Note:** Hatane se group aise toot sakta hai jise dhoondna mushkil hai. Jodne se sirf do groups milte hain.

## Hal tak pahuncho

### Example 1: ek hi subject ke chaar rooms

Ek line me folders 2, slips 3, folders 4, slips 1, sab ek hi subject ke. Room 1 aur 2 jodne par 2 · 3 = 6. Room 3 aur 4 jodne par 4 · 1 = 4 aur. Dono groups jodne par 2 · 1 + 4 · 3 = 14 aur, to total 24, jo 6 folders gune 4 slips hai.

**Kyun ye example?** Isse dikhta hai ki jodne par sirf aar-paar wale pairs judte hain.

### Brute force

Har din groups dobara banao aur phir se gino. 30000 din aur 60000 rooms aur tubes ke saath ye karib 2 billion steps hai.

### Optimal

Dinon ko ulta padho, to tubes sirf judti hain. Har group subject se folders aur slips ka map rakhta hai. Do groups jodne ke liye chhote map par chalo. Har subject ke liye total me `folders_small · slips_big + slips_small · folders_big` jodo, phir entry bade map me daalo. Entry tabhi hilti hai jab uska map kam se kam dugna ho, to kul karib `n log n` moves hain. Har tube wapas lagne se pehle total likh lo.

## Code likho

Input padho, `tallySlips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slips-that-can-still-find-fold-run]]

Time complexity O(m α + n log² n) hai aur extra space O(n + m) hai.

Aam galti: total ko 32 bit me rakhna. Wo 10 ki power 14 se aage ja sakta hai.

**Deletion ke saath groups ke andar ginti karni ho to ulta chalo aur sirf jodne ke aar-paar wale pairs ka kharcha do.**
