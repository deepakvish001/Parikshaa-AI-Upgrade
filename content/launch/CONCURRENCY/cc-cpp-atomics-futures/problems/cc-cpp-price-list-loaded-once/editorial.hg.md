## Samasya

**Kai threads ek saath maangen aur load fail ho sakta ho, tab cheez pehli zaroorat par ek hi baar kaise load karein?**

```text
Input     Output
2 3       40 0 2
10 20     30 0 2
0 0       20 0 2
3 0 0 1
2 1 0
1 1
```

Sample 1 mein dukaan 0 aur 1 ko ek ek thread load karta hai; baaki wait karke wahi price padhte hain.

## Samasya samjho

- Safal load poore din yaad rehta hai.
- Fail load ek caller ko bataya jaata hai aur koi yaad nahi rakhta.

> **Note:** har dukaan ko apna flag chahiye, aur naye object ko naye flags.

## Hal tak pahuncho

### Example 1: ek failure, teen callers

Dukaan 4 ek baar fail hoti hai aur teen threads poochhte hain. Ek `load` chalata hai, exception leta hai aur nikal jaata hai. Phir doosra `load` chalata hai jo price 15 ke saath safal hota hai. Teesra flag use hua paata hai aur bas 15 padhta hai. To ek caller fail, do ko 15, aur `load` do baar chala.

**Kyun ye example?** isse dikhta hai ki throw karne wala run flag kharch nahi karta.

### Brute force

Poori book par ek mutex sahi hai, par ek dukaan ka slow load har dukaan ke customers ko rok deta hai.

### Optimal

`std::call_once(flag, f)` `f` ko callers mein se theek ek mein chalata hai aur baaki wait karte hain. `f` return kare to flag khatam, aur `f` ne jo likha wo sabko dikhta hai. `f` throw kare to flag khatam nahi hota, isliye doosra caller `f` chalata hai. Object ke andar har dukaan ka ek flag rakhne se saare rules mil jaate hain.

## Code likho

Ek `PriceBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * k) hai aur extra space O(n) hai.

Aam galti: `call_once` ko diye function ke andar exception pakad lena, jisse dukaan bina price ke done ho jaati hai.

**Dobara try chahiye to exception ko `call_once` se bahar jaane do.**
