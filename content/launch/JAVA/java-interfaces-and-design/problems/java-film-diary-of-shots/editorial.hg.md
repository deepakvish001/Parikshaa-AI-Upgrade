## Samasya

**Chaar tay shot types ko kaise banayein aur unki cost jaldi kaise jodein?**

```text
Input        Output
5            750
talk 2       4250
fight 3 5    375
retake 1     5375
total all    750
total talk
```

2 pages ka talk 750 hai, fight 4250 aur shot 1 ka retake 375. Teeno milkar 5375, jabki `talk` mein sirf pehla hai.

## Samasya samjho

- Retake ek aisa shot hai jiske andar doosra shot hai.
- Mana hua retake kuch add nahi karta, isliye number sirf diary ke shots ginte hain.

> **Note:** odd cost ka aadha upar round hota hai.

## Hal tak pahuncho

### Example 1: ek page ke talk ka retake

`talk 1` ki cost 375 hai. `retake 1` ki cost 188 hai, 187 nahi. Ab `total all` 563 hai aur `total talk` ab bhi 375. `retake 2` par `no` aata hai, kyunki shot 2 retake hai.

**Kyun ye example?** isme rounding, alag kinds aur mana karna teeno dikhte hain.

### Brute force

List rakho aur har `total` par har shot dekh kar uska type check karo. 50000 shots aur 50000 sawaal ho to ye arabon checks hain.

### Optimal

`sealed interface Shot permits Talk, Fight, Song, Retake` likho jisme `long cost()` ho. Records constructor aur fields muft mein dete hain, aur har ek apna `cost()` likhta hai; `Retake` andar wale shot ki cost maangta hai. `add` mein cost ko map mein shot ke kind aur `all` dono mein daalo. Kind `instanceof` se pata chalta hai, kyunki Java 17 mein pattern wala `switch` abhi nahi hai. `long` lo: pachaas hazaar badi fights `int` ki range paar kar deti hain.

## Code likho

Ek `Diary` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: jod `int` mein rakhna, jo chupchaap negative ho jaata hai.

**Types ki list band ho to interface seal karo, aur dobara ginne ki jagah jod saath saath update karo.**
