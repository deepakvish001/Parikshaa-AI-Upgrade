## Samasya

**Ek hi barrier round dar round crew ko saath kaise rakhe?**

```text
Input     Output
3 2       38
5 10 20   41
```

Teen workers pehle round mein 6, 11 aur 21 jodte hain, to board par 38 aata hai. Doosre round mein har koi ek zyada jodta hai, to 41.

## Samasya samjho

- Us round ka aakhri worker `arrive` call karne se pehle koi worker `arrive` se return nahi kar sakta.
- Har round mein theek ek caller ko `true` milta hai.

> **Note:** wahi workers turant laut aate hain, jabki doosre shayad abhi so rahe hon.

## Hal tak pahuncho

### Example 1: tez worker laut aata hai

Do ki crew lo. Asha aati hai aur so jaati hai. Ravi aata hai, round poora karta hai aur use jagata hai. Asha ke jaagne se pehle Ravi aage bhaag kar `arrive` dobara call karta hai. Count phir 1 ho jaata hai. Agar Asha count ke zero hone ka wait kare to wo soti rehti hai, aur Ravi uska wait karta hai: dono atke. Agar wo round number ke badalne ka wait kare to dekhti hai ki badal gaya aur nikal jaati hai.

**Kyun ye example?** yahi case seedhe solution ko todta hai.

### Brute force

Arrivals gino, count `k` tak pahunchne ka wait karo, aur kabhi reset mat karo. Pehla round sahi hai aur baad ke har round mein workers seedhe nikal jaate hain.

### Optimal

Count aur generation number ek mutex ke andar rakho. Caller generation yaad rakhta hai, phir khud ko jodta hai. Aakhri wala count reset karta hai, generation badhata hai, `notify_all` karta hai aur `true` deta hai. Baaki tab tak wait karte hain jab tak generation yaad wali se alag na ho. Count reset karne se sone wale confuse nahi hote, kyunki wo use dekhte hi nahi.

## Code likho

Ek `CrewBarrier` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * k) hai aur extra space O(1) hai.

Aam galti: count par wait karna; agla round use purane sone walon ke padhne se pehle badal deta hai.

**Reusable barrier naye round ka wait karta hai, logon ki ginti ka nahi.**
