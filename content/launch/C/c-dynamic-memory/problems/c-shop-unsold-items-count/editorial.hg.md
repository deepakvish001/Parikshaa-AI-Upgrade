## Samasya

**Kitne items nahi bike, aur kaunsa sabse zyada bika?**

```text
Input           Output
2               1 2 0
4 5 2 3 2 3 1   3 0 0
3 0
```

Sales 2 3 2 3 1 hain. Item 1 ki ek sale hai, items 2 aur 3 ki do, item 4 ki koi nahi. To ek item unsold hai aur best 2 hai.

## Samasya samjho

- Item numbers 1 se `n` tak hain, to counter `i - 1` item `i` ka hai.
- Teesra number har din 0 hona chahiye.

> **Note:** kisi din na item ho na sale, aisa ho sakta hai.

## Hal tak pahuncho

### Example 1: chhoti dukaan

Paanch items aur sales 5 2 5 lo. `take_zeroed` paanch counters deta hai, sab 0. Teen sales ke baad counters 0, 1, 0, 0, 2 hain. Un par chalte hue items 1, 3 aur 4 unsold milte hain. Item 2 top ko 1 karta hai, phir item 5 use 2 karta hai. Jawab 3 aur 5 hai, aur block wapas hota hai.

**Kyun ye example?** isse dikhta hai ki counters zero se kyun shuru hone chahiye.

### Brute force

Har item ko saari sales par chal kar gino. `100000` items aur `10000` sales par ye ek billion steps hain, bahut slow.

### Optimal

`take_zeroed` se `n` zero counters maango, jo `calloc` jaisa chalta hai. Har sale apne counter mein ek jodti hai. Counters par ek chakkar zeros ginta hai aur best item rakhta hai, use sirf sach mein badi ginti par badalta hai, to tie mein chhota number jeetta hai. Phir function ke har raaste par block wapas karo. `n` 0 ho to pointer `NULL` hai aur dono loops kuch nahi karte.

## Code likho

Input padho, `day_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `malloc` se block lekar junk mein jodna, ya jaldi return karke block rakh lena.

**Counters zero se shuru hote hain, to zero wali memory maango.**
