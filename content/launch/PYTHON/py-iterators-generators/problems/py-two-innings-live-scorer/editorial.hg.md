## Samasya

**Ek generator live score kaise rakhe aur balls ek ek karke le?**

```text
Input   Output
7       1/0 1 2
1 8     2/0 1 2
2 5     4/0 1 1
1 1     2/1 2 3
1 wd    WIN 5/0 2
2 4     WIN 8/1 3
1 W     closed
2 1
1 6
2 0
```

Chase 1 mein single se number 2 strike par aata hai, wide bina ball ke run jodti hai, wicket par number 3 aata hai, aur six se target pura hota hai.

## Samasya samjho

- Returned value `StopIteration` ke andar uski `value` ban kar aati hai.
- Khatam hua generator khatam hi rehta hai; naya sirf nayi call se banta hai.

> **Note:** runs wala check pehle aata hai, isliye aakhri ball par target pura ho to jeet hai.

## Hal tak pahuncho

### Example 1: over ka ant

`innings(2, 20)` banao aur `next` call karo: `0/0 0 1` dikhta hai. Paanch baar `0` bhejo. Ab `1` bhejo: run ends badalta hai, phir chhathi ball unhe wapas badalti hai, to number 1 phir strike par hai aur state `1/0 6 1` hai.

**Kyun ye example?** ek ball par do swaps wahi jagah hai jahan haath se likhe scoreboard aksar galat hote hain.

### Brute force

Saari deliveries rakho aur har ek ke baad runs, wickets aur ends dobara gino. Bharosa karna aasaan hai, par tees hazaarvi ball pehle ka saara kaam dohraati hai, kul mila kar karodon steps.

### Optimal

Generator apne local variables rukne ke beech khud yaad rakhta hai. `while True` likho aur usme `ball = yield state`. `ball` se score badlo, rules ke hisaab se ends swap karo, phir ant check karke result `return` karo. Generator ke andar `return` wahi text lekar `StopIteration` uthata hai.

## Code likho

Input padho, `innings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: result ko yield karke aage chalte rehna, jisse khatam chase band hone ke bajay balls leta rehta hai.

**`send` value andar daalta hai, `yield` bahar deta hai, aur `return` generator ko hamesha ke liye band karta hai.**
