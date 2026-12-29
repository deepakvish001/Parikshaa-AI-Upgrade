## Samasya

**Har order ek free rider ko do, badalne wale rule se, aur free rider ke hote koi order wait na kare.**

```text
Input              Output
10                 yes
rider asha 0 0     yes
rider ravi 5 5     on:ravi
order o1 4 4 9 9   on:asha
order o2 1 1 2 2   waiting
order o3 5 5 6 6   yes
delivered o1       on:ravi
status o3          done
status o1          no
delivered o1       o1>ravi o2>asha o3>ravi
log
```

Ravi `o1` ke zyada paas hai, isliye Asha ko `o2` milta hai. `o3` ko koi nahi milta. Ravi deliver karte hi use le leta hai, aur log mein teen entries hain.

## Samasya samjho

- Rule do numbers dekhta hai aur ek deta hai. Wo na rider ko jaanta hai, na order ko, na queue ko.
- Orders tabhi wait karte hain jab koi free nahi, isliye free hone wale rider ki tulna kisi se nahi karni padti.
- Rest par hona aur order hona do alag baatein hain; free matlab dono nahi.

> **Note:** Doosri baat is system ka invariant hai. Round mein ise zor se bolo.

## Hal tak pahuncho

### Example 1: chhote shehar ke do rider

K aur L free hain, dukaan se 3 aur 5 steps door. K ko order one milta hai. L ko order two. Order three wait karta hai. L rest par jaata hai aur phir deliver karta hai: order three koi nahi leta. K deliver karta hai aur use leta hai.

**Kyun ye example?** Isse dikhta hai ki deliver karna hamesha free hona nahi hota.

### Brute force

Jagah, ginti aur state ke maps ek class mein rakho aur har rule ka `if` likho. Tab "sabse purana waiting order lo" wali lines chaar methods mein hoti hain, aur unme se ek jaldi hi rest ko bhool jaata hai.

### Optimal

`Rider` `isFree` aur steps batata hai, `Order` apni state aur apna rider jaanta hai. `Dispatcher` rule se cost poochta hai aur sabse kam rakhta hai. Free hone ke chaaron raaste ek method par khatam hote hain, jo rider aur queue dekhta hai. Log usi ek jagah call hota hai jahan order diye jaate hain.

```text
   «interface»                          «interface»
    RiderRule <------- Dispatcher ------->  Log
  cost(steps, done)    order, delivered,  assigned(order,
    ^    ^    ^        cancel, rest,       ^      rider)
    |    |    |        back, status        |
    |    |  Mixed        |       |       Diary
    |    |  (program's)  | 0..*  | 0..*  (program's)
    |  FewestDone      Rider -- Order
  Nearest              place,   from, to,
                       done     state
```

## Code likho

Ek `Dispatcher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for an order hai aur extra space O(r + n) hai.

Aam galti: Free riders ki alag list rakhna. Use har method mein theek karna padta hai, aur rest ya cancel ke baad wo jhooth bolti hai.

**Jab chaar events ke baad wahi kadam aata hai, us kadam ko ek ghar do.**
