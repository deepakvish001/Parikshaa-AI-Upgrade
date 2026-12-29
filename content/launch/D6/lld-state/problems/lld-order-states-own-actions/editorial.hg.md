## Samasya

**Order ke har state ko batane do ki kya allowed hai, use karne do aur jawab likhne do.**

```text
Input            Output
10               cancel pay
order o1 450     cannot ship while placed
actions o1       paid 450
act o1 ship      on the way
act o1 pay       nobody home, try 1
act o1 ship      delivered
act o1 miss      returned, 450 paid back
act o1 deliver   -
act o1 return    placed paid shipped delivered returned
actions o1
history o1
```

Order placed ho to ship karna mana hai, kyunki `placed` ki list mein sirf cancel aur pay hain. Ant mein `returned` ki list khaali hai.

## Samasya samjho

- `act` ki jaanch sab states ke liye ek hi hai: kya shabd list mein hai?
- State ki har khaas baat, uske messages bhi, usi state ki class mein hai.
- `history()` copy deta hai, kyunki wo order ki apni yaad hai.

> **Note:** Miss ki ginti jaisa counter state ka data hai, isliye wo object ka hai, class ka nahi.

## Hal tak pahuncho

### Example 1: hostel ke kamre ka parcel

Parcel shipped hai aur koi darwaza nahi kholta. State object 1 ginta hai aur rehta hai. Office order ko check mein le jaata hai, aur check us object ko rakhta hai. Approve ke baad wahi object wapas hai, ab bhi 1 par, isliye agla miss try 2 kehta hai.

**Kyun ye example?** Jaakar laut aane mein kuch nahi khoya, kyunki object khud wapas aaya.

### Brute force

State ko shabd rakho, shabdon se actions ki table aur messages ke liye lamba `if`. Har naya state table aur `if` dono badalta hai. Program ke `draft` aur `check` dono mein nahi hain.

### Optimal

`Order` state se actions maangta hai, ek hi jagah mana karta hai, warna `perform` call karta hai. State agle object ke saath `moveTo` call karta hai. Naya state matlab nayi class jo apne actions khud batati hai.

```text
  Order -----------------------> OrderState
  amount, state, moveTo      1   name, actions
  act, actions, history          perform(action, order)
                                    ^
                                    |
    +---------+----------+----------+---------+
    |         |          |          |         |
  Placed    Paid      Shipped   Delivered   Final(name)
                      (misses)              cancelled, returned

  the program's own: DraftState, CheckState(before)
```

## Code likho

Ek `Order` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for an action hai aur extra space O(h) for a history of h states hai.

Aam galti: History ki asli list hi return karna. Jo pehla caller use khaali kare, usne order ka koi method call kiye bina order badal diya.

**Order darwaze par pehra deta hai; niyam states jaante hain.**
