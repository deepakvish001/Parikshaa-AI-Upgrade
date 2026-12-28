## Samasya

**Chuno ki chain ki kaunsi sheets shelf par rahein, taaki wapsi ka sabse bada load jitna ho sake utna chhota ho.**

```text
Input         Output
1             12 3
6             0 3 5
4 3 5 2 6 1
```

Sheets 0, 3 aur 5 rakhne par loads 12, 12 aur 7 hain. Sirf 0 aur 3 rakhne par ant mein 4 + 2 + 6 + 1 = 13 hota.

## Samasya samjho

- Rakhi sheet har baad ke tukde mein bhi jagah leti hai.
- Aakhri tukda kabhi dobara nahi banta; wo jaate waqt se hi wahin hai.

> **Note:** Har sheet zyada se zyada ek baar dobara banti hai, isliye extra kaam ek aur baar jaane se kam hai.

## Hal tak pahuncho

### Example 1: ek chhoti chain

Sizes 2, 5, 1, 5, 1 aur 8 ki shelf lo. Sheet 0 ka total 2 hai. Sheet 1 total 7 ke saath rakhi ja sakti hai. Sheet 2, sheet 0 ke baad aati hai, beech mein 5, 2 + 5 = 7 samata hai: total 3. Sheet 3, sheet 2 ke baad total 8 par. Sheet 4, sheet 2 ke baad, 3 + 5 = 8 samata hai: total 4. Ant sheet 4 ke baad aata hai. To 0, 2 aur 4 ke saath 8 kaafi hai.

**Kyun ye example?** Sheet 1 bhi mumkin thi, par uska total 7 aage ka sab kuch rok deta hai.

### Brute force

Rakhi sheets ke saare sets aazmao. 40 sheets par hi 2 ki power 39 sets hain.

### Optimal

Ek tay `M` ke liye poochho ki wo kaafi hai ya nahi. Aage ko sirf sabse nayi rakhi sheet aur sab rakhi sheets ka total dikhta hai, aur chhota total kabhi bura nahi hota. Isliye har sheet ke liye uska size aur un pehle ki sheets ka sabse chhota total jodo jinka tukda us tak samata hai. Wo tukda sirf badhta hai, isliye fail hui sheet hamesha ke liye hatti hai, aur total ka heap bachi hui best sheet deta hai. Aadha karte hue sabse chhota `M` milta hai.

## Code likho

Input padho, `least_shelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n log S) hai aur extra space O(n) hai.

Aam galti: Har tukde ko jitna ho sake utna lamba banana. Uske baad ki badi sheet phir har agle tukde mein shelf par rehti hai.

**Rakhi hui sheet wo kiraya hai jo wapsi ke uske paas pahunchne tak dena padta hai.**
