## Samasya

**Har sawaal ke liye wo pehla minute batao jab stand `x` wale khaali block me kam se kam `k` stands hon.**

```text
Input    Output
6 2 4    1 0 2 -1
011010
5 3
5 3
1 1
3 2
2 1
```

Stand 5 khaali hone se block 4..6 banta hai, jo stand 5 aur length 3 wale sawaal ka jawab minute 1 par deta hai. Stand 3 khaali hone se 3..6 banta hai, jo stand 3 aur length 2 ka jawab minute 2 par deta hai.

## Samasya samjho

- `x` ko shaamil karte `k` saath-saath khaali stands tabhi hote hain jab `x` ke khaali block ka size kam se kam `k` ho.
- Khaali blocks sirf badhte hain, kyunki koi aircraft aata nahi.
- Saare sawaal pehle se pata hain, to kisi bhi kram me jawab de sakte hain.

> **Note:** Bhare stand ka abhi koi block nahi. Uske sawaal bas usi par intezaar karte hain jab tak wo khaali na ho.

## Hal tak pahuncho

### Example 1: paanch stands ki line

Line 11011 lo aur ek departure, stand 2. Minute 0 par sirf stand 3 khaali hai, to stand 3 par k = 1 wale sawaalon ko 0. Minute 1 par stand 2 khaali hota hai, block 2..3 banta hai, aur stand 2 ya 3 par k 2 tak wale sawaalon ko 1. Sawaal (2, 3) -1 par hi rehta hai.

**Kyun ye example?** Ek departure kai sawaalon ka jawab saath deta hai, aur kuch ko kabhi jawab nahi milta.

### Brute force

Har departure ke baad har waiting sawaal dekho aur uska block left-right chalo. 40000 departures, 40000 sawaal aur lambe blocks ke saath ye bahut zyada kaam hai.

### Optimal

Union-find khaali blocks aur unke size rakhta hai. Har block un sawaalon ka min-heap bhi rakhta hai jinka stand usme hai, `k` ke kram me. Shuru me har sawaal apne stand ke heap me daalo. Stands ek-ek karke khaali karo, pehle wo jo shuru se khaali hain (minute 0). Khaali padosiyon se jodo, chhota heap bade me daalo, phir jab tak sabse chhota `k` block ke size se zyada nahi, nikaalte raho; abhi ka minute jawab hai. Har sawaal hamesha kam se kam dugne heap me hi jaata hai, to kul kaam kam hai.

## Code likho

Input padho, `firstRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:charter-bay-first-room-for-wid-run]]

Time complexity O((n + q log q) log n) hai aur extra space O(n + q) hai.

Aam galti: Departure ke baad sirf ek sawaal nikaalna, ya bhoolna ki departure do blocks jod sakta hai.

**Jab cheezein sirf judti hain, to sawaalon ko judte groups ke saath chalne do.**
