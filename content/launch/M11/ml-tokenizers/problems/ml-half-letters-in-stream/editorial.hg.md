## Samasya

**Har token ke baad theek wahi letters return karo jo pakke hain, aur har pakke toote byte ka ek sign.**

```text
Input              Output
1                  2 67 104
4                  0
4 67 104 224 164   1 2330
0                  2 2366 33
2 154 224          0
3 164 190 33
```

224 aur 164 abhi Hindi letter ban sakte hain, isliye wo rukte hain. 154 aate hi letter 2330 poora hota hai, aur 224 se agla intezaar shuru hota hai.

## Samasya samjho

- Token letter nahi hai: usme kai letters, ek letter ka hissa, ya kuch bhi nahi ho sakta.
- Pakka hona dono taraf zaroori hai: toota byte bhi turant dikhta hai.
- `close()` har ruke byte ka ek sign banata hai.

> **Note:** Jo bhi chat window reply ko type hote dikhati hai, yahi karti hai. Hold na ho to Hindi text mein toote signs dikhte hain jo kabhi nahi hat-te.

## Hal tak pahuncho

### Example 1: letter jo kabhi aaya nahi

Tokens hain `226 130` aur `65`. Pehle ke baad dono bytes ruke hain, kyunki `226 130` se kai letters shuru hote hain. Byte 65 128 aur 191 ke beech nahi hai. Isliye dono ruke bytes ka ek-ek sign banta hai, aur 65 dobara dekha jaata hai: wo `A` hai. Doosri call teen letters return karti hai.

**Kyun ye example?** Isse dikhta hai ki todne wala byte khota nahi, aur do ruke bytes se do signs bante hain.

### Brute force

Har token ke baad poori stream dobara padho aur sirf naya hissa do. 60,000 tokens par ye billions steps hain, aur reply jitna lamba utna dheema.

### Optimal

Ruke bytes se pehle ka sab tay hai, isliye sirf unhe yaad rakho, zyada se zyada teen. Naya byte teen mein se ek kaam karta hai: fit hokar letter poora karta hai, fit hokar khud bhi rukta hai, ya fit nahi hota. Aakhri haal mein hold ko signs mein khaali karo aur byte ko pehla byte maano. Doosre byte ki range pehle par depend karti hai, isliye use turant jaancho, letter ke ant mein nahi.

## Code likho

Ek `LetterWindow` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B) hai aur extra space O(1) hai.

Aam galti: Sirf lambai dekhna. 224 ke baad byte 130 kabhi sahi nahi ho sakta, isliye dono abhi dikhne chahiye, ek byte baad nahi.

**Byte ko tabhi tak roko jab tak koi poora letter usse shuru ho sakta hai.**
