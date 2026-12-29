## Samasya

**Purani desk ko naye chhote roles ke upar zinda rakho, aur naye clerk ko unme se sirf do istemal karne do.**

```text
Input                Output
8                    ok
shelf 50 10          8
receive pen 8        5
stockof pen          5
add cap 5            ok
sell pen 3           3
exchange pen cap 2   in:cap:5 out:pen:3 out:cap:2 in:pen:2 in:pen:3
refill pen
diary
```

Desk ko wo 8 pen dikhte hain jo uske bina aaye, kyunki wo har baar counter se poochti hai. Clerk ko 7 milte hain aur wo 3 andar leta hai.

## Samasya samjho

- `DeskAdapter` ek translator hai: aage purane shabd, peeche chhote roles.
- Mana karne ki do bhashayen hain: chhote roles mein `false`, purani desk par `-1`.
- `RefillClerk` kuch bahar de hi nahi sakta, kyunki kisi ne use `Issuer` diya hi nahi.

> **Note:** Is shakl ko adapter kehte hain. Isse purane users ek ek karke naye par aa sakte hain.

## Hal tak pahuncho

### Example 1: sabun wala hostel store

Shelf mein 6 ki jagah hai aur 4 sabun hain. Purani call `addStock` 3 ke saath receiver se poochti hai, wo `false` bolta hai, isliye desk `-1` return karti hai. Phir `sell` 1 ke saath `3` deta hai.

**Kyun ye example?** Jagah ka niyam sirf ek hi jagah hai, aur desk phir bhi sahi jawab deti hai.

### Brute force

Purani desk ko apni bahi rakhne do aur har badlaav copy karo. Andar aur bahar ke har raaste ko copy yaad rakhni hogi. Jo pehla bhoola, uske baad dono bahiyan alag hain, aur koi nahi jaanta kaun si sahi hai.

### Optimal

Constructor mein teen chhote objects lo aur koi number mat rakho. `addStock` aur `sell` pehle kaam karte hain, phir ginte hain. `exchange` pehle bahar deta hai, isliye mana hone par kuch hilne se pehle hi ruk jaata hai. Clerk ko bas ek counter aur ek receiver milta hai.

```text
 old programs --> «interface» OldDesk      RefillClerk
                  5 methods                 |      |
                     ^                      |      |
                     |                      |      |
                 DeskAdapter                |      |
                  |    |   |                |      |
           +------+    |   +----> Issuer    |      |
           v           v                    |      |
        Counter     Receiver <--------------|------+
           ^                                |
           +--------------------------------+
```

## Code likho

Ek `DeskAdapter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for the adapter and the clerk hai.

Aam galti: Teeno roles wala ek hi object maangna, ya seedha `Shelf` maangna. Tab naye roles sirf kaagaz par chhote hain, aur teen alag helpers fit nahi hote.

**Purane interface ko patle translator ki tarah jeene do, aur kisi naye ko us par mat tikne do.**
