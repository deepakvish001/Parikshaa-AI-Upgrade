## Samasya

**Ek hafte ki recommendations ko paanch numbers se padho, jo milkar batate hain ki kya sirf mashhoor films aage badhayi ja rahi hain.**

```text
Input       Output
1           0.750000 0.320755 0.600000 0.500000 0.750000
5 4 2
8 3 1 0 0
0 1
0 1
0 2
0 1
0 0 3 1
```

Chaar mein teen hits achhe lagte hain, lekin chhooti hui film ke 0 views the aur wazan 1, teeno hits ke kul wazan se zyada, isliye fair rate sirf 0.320755 hai.

## Samasya samjho

- `views` is hafte se pehle ke hain, isliye unme jawab chhupa nahi hai.
- Wazan us film ka hai jo dekhi gayi, dikhayi gayi films ka nahi.
- Head share jagah ginta hai, coverage alag alag films ginta hai.

> **Note:** Kam dekhi film dekhne wale viewers plain rate mein chhota group hain. Wazan us group ko uski awaaz wapas dete hain.

## Hal tak pahuncho

### Example 1: ek nanha sa app

Views 9, 4, 0. Viewers ne film 0, 1, 2 dekhi aur har shelf par film 0 hai. Plain rate 1/3 hai. Wazan 0.1, 0.2 aur 1 hain, isliye fair rate 0.1/1.3 = 0.077. Coverage 1/3 hai, aur 13 mein se 9 views wali film 0 head hai, isliye head share 1 hai.

**Kyun ye example?** Sabke liye ek hi shelf ho to plain aur fair ka farq saaf dikhta hai.

### Brute force

Har film ke liye saari shelves dobara dekho: 20,000 films guna 100,000 jagah, yaani 2 billion baar dekhna.

### Optimal

Table ko column bane `watched` se compare karo, aur poocho ki row mein koi jagah true hai ya nahi: yahi hit list hai. Wazan ke liye `views` ko `watched` se index karo. Negative views ka stable sort kram deta hai; uska running sum head ko us pehli jagah khatam karta hai jahan aadha poora ho, aur uski pehli `k` films lazy shelf hain. Films par bane true ya false arrays se coverage aur head share seedhe average ban jaate hain.

## Code likho

Input padho, `audit_shelves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + m k) hai aur extra space O(n + m k) hai.

Aam galti: Sum ke dugne ko "total se zyada" se compare karna. Jab aage ki films ke paas theek aadhe views hon, to ek film zyada aa jaati hai.

**Hit rate ka matlab tab tak kam hai jab tak pata na ho ki lazy popular shelf kitna laati.**
