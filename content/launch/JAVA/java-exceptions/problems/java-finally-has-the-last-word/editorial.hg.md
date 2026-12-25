## Samasya

**Result bhi return ho aur har raaste par machine saaf bhi rahe, ye kaise karein?**

```text
Input   Output
3 5     time 18 meter=0 door=open
4 0     overload meter=0 door=open
7 0     power cut meter=0 door=open
3 1
```

Pehla wash 10 + 2 * 4 = 18 return karta hai. Saat kapde limit se zyaada hain, isliye `overload` print hota hai. Teesra wash `PowerCut` se khatam hota hai, jise program khud catch karta hai. Teeno lines mein meter reset aur door open hai.

## Samasya samjho

- Bahar jaane ke teen raaste hain: normal return, caught overload, aur seedha nikalta power cut.
- Meter ko reset hone se pehle padhna hai.
- Power cut caller tak pahunchna chahiye.

> **Note:** fail hue spin ke baad meter 0 nahi hota, isliye wahan bhi cleanup chahiye.

## Hal tak pahuncho

### Example 1: wash mein light gayi

Door lock hota hai aur `spin(6)` 6 minutes jodta hai, phir `PowerCut` throw karta hai. `catch` mein sirf `IllegalStateException` likha hai, isliye wo match nahi karta. Exception method se nikalne se pehle `finally` chalta hai: meter 0 aur door open. Phir caller ko `PowerCut` milta hai.

**Kyun ye example?** cleanup hua jabki method ki koi line ye exception handle nahi karti.

### Brute force

Har `return` se pehle `reset` aur `unlock` likho, aur ek doosra `catch` jodo jo safai karke power cut dobara throw kare. Teen copies chal jaati hain, par naye raaste ko nayi copy chahiye.

### Optimal

Pehle lock karo. `try` ke andar spin karke `return m.meter();` likho. Java `return` ki value `finally` chalane se pehle nikaal leta hai, isliye `finally` meter reset kare tab bhi minutes safe hain. Sirf `IllegalStateException` catch karke -1 return karo. `reset` aur `unlock` ko ek baar `finally` mein rakho.

## Code likho

Input padho, `wash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `finally` ke andar `return` likhna. Wo jo hone wala tha use badal deta hai, isliye power cut chupchaap gayab ho jaata hai. Poore statement ke baad meter padhna bhi galat hai: tab tak wo 0 ho chuka hai.

**Result `try` mein chuno, safai `finally` mein karo, aur `finally` se kabhi return mat karo.**
