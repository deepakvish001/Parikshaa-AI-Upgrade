## Samasya

**Un bills aur payments ko jodo jo samay me kaafi paas hain, aur har event ko usi pal chhod do jab koi naya partner nahi aa sakta.**

```text
Input             Output
8                 b1 pairs - held 1
2 10 3            p1 pairs b1 held 2
bill 100 981 b1   p2 late
pay 105 981 p1    p3 pairs b1 held 3
pay 99 981 p2     b2 pairs p1 held 4
pay 103 981 p3    p4 pairs - held 3
bill 107 981 b2   p5 pairs b2 held 3
pay 112 742 p4
pay 117 981 p5
```

`b1` ko do payments milte hain. `p4` doosre phone ka hai, phir bhi wo mark ko 109 tak le jaata hai, aur isse `p1` aur `p3` memory se nikal jaate hain.

## Samasya samjho

- Koi bhi side pehle aa sakti hai, isliye har accepted event doosri side me dhoondhta hai aur phir khud intezaar karta hai.
- Mark batata hai ki kaunse samay abhi aa sakte hain. Bhoolne ki ijaazat sirf wahi deta hai.
- Interval dono dishaon me ek jaisa nahi hai, isliye intezaar bhi nahi.

> **Note:** Pair sirf ek baar milta hai: dono me se jo baad me aata hai, wo use dhoondhta hai.

## Hal tak pahuncho

### Example 1: har side kitna rukti hai

`before` 2, `after` 10. 100 wala bill 110 tak ke payments se pair banta hai, isliye wo tab tak rehta hai jab tak mark 111 na ho. 100 wala payment 90 se 102 tak ke bills se pair banta hai, isliye mark 103 hote hi jaata hai.

**Kyun ye example?** Payment ke liye niyam ko ulta karo: uske bills `time - after` aur `time + before` ke beech hain. Isliye aakhri kaam ka pal `time + before` hai.

### Brute force

Sab kuch rakho aur har baar saare events dekho. 3000 events par ye chal jaata hai; saal bhar khuli dukaan saal bhar ki memory leti hai.

### Optimal

Aate hi samay ko mark se milao, phir mark badhao. Jin events ka aakhri kaam ka pal mark se kam hai, unhe heap se aur unki lists se nikaalo. Doosri kind aur usi phone ki list me partners dhoondho, unhe sort karo, aur naye event ko uski list aur heap me daalo. Koi accepted partner chhoot nahi sakta: uska aakhri kaam ka pal kam se kam naye event ke samay jitna hai, yaani kam se kam mark jitna.

## Code likho

Ek `Matcher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log q + events of the same phone) per event hai aur extra space O(events that can still pair) hai.

Aam galti: Safai sirf tab karna jab wahi phone phir aaye. Thode customers wale tests me sab theek dikhta hai, par zyada customers ek hi baar aate hain, aur unke events hamesha pade rehte hain.

**State ke bante hi uski expiry tay honi chahiye.**
