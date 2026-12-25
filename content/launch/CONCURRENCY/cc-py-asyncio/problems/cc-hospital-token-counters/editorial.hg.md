## Samasya

**Board dheema ho to bina repeat numbers kaise do, aur departments ko ek doosre ke peeche line mein bhi na lagao?**

```text
Input   Output
2 3     6 7 1
5 0     7 1
1 2 1   2
1 1 1
2 3 2
```

Patient 1 aur 2 board 1 share karte hain, isliye unhe ek ke baad ek 6 aur 7 milta hai. Patient 3 usi time board 2 use karta hai, to do boards saath busy the.

## Samasya samjho

- Har `await` wo jagah hai jahan doosre tasks chal sakte hain.
- "Ek hi pal" alag boards ginta hai, to wo tabhi badhta hai jab departments azaad chalein.

> **Note:** asyncio mein ek hi thread hai, phir bhi `await` ke aar paar race hota hai.

## Hal tak pahuncho

### Example 1: do patients, ek board

Board par 3 hai. Dono tasks shuru hote hain, kisi ke likhne se pehle dono 3 padhte hain, aur dono 4 likhte hain: ek token kho gaya. Lock ke saath doosra task `async with` par rukta hai jab tak pehla 4 na likh de, phir 4 padhta hai aur 5 likhta hai.

**Kyun ye example?** isse wo race dikhta hai jise lock hatata hai.

### Brute force

Poore hospital ko ek single lock se, ek request ek time par serve karo. Tokens sahi aate hain, par ek department ka dheema board har doosre department ko rok deta hai.

### Optimal

`__init__` mein `self.lock = asyncio.Lock()` rakho, taaki har counter ka apna lock ho. `take` mein read, addition aur write `async with self.lock` ke andar karo. Wait karne wale tasks usi order mein jagaye jaate hain jisme aaye, to patients maangne ke order mein serve hote hain. Andar kuch fail ho to bhi `async with` lock chhod deta hai. Alag boards ke counters ek doosre ke lock ko chhoote nahi, to wo saath saath chalte hain.

## Code likho

Ek `TokenCounter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total turns) hai aur extra space O(d + p) hai.

Aam galti: sirf write ko lock karna; number pehle hi padh liya tha aur purana ho sakta hai.

**Poora read-change-write lock karo, aur sirf us cheez ke liye jise wo bachata hai.**
