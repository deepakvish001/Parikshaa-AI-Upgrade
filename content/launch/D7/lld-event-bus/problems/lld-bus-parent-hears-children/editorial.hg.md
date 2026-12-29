## Samasya

**Event ko har us handler tak pahunchao jisne uska type ya us se upar ka koi type maanga hai.**

```text
Input             Output
6                 ok
type order -      ok
type paid order   1
on order asha     2
on paid ravi      ravi paid tea
emit paid tea     asha paid tea
emit order milk   2
                  asha order milk
                  1
```

`paid` `order` ke neeche hai, isliye Asha dono event sunti hai, jabki Ravi sirf apna type sunta hai.

## Samasya samjho

- Bhejne wala type batata hai aur kabhi nahi jaanta ki kaun sun raha hai.
- Upar jaana theek hai, neeche nahi: jise payment chahiye use har order nahi chahiye.
- Number subscription ka hai, handler ka nahi, kyunki ek object kai subscriptions rakh sakta hai.

> **Note:** Ye observer ka idea hai, beech mein ek bichauliye ke saath: bhejne wala aur handler sirf bus ko jaante hain.

## Hal tak pahuncho

### Example 1: hostel ka notice system

`mess` `hostel` ke neeche hai. Warden `hostel` sunta hai, cook `mess` aur `hostel` dono. `mess` ka event pehle cook ko chunta hai, phir warden ko; cook ki doosri jagah chhod di jaati hai. Do call.

**Kyun ye example?** Isme neeche se upar ka kram dikhta hai, aur ek object do level par.

### Brute force

Saari subscriptions ki ek list, aur har event par har entry se sawaal: kya tumhara type is se upar hai? Sahi hai, par har event sab types ka kharch uthata hai, aur level ke kram ke liye sort chahiye.

### Optimal

Bus type ke naam se do chhoti tables rakhta hai, parent aur subscriptions. Ek private method ek hi sawaal ka jawab deta hai: ye type kaun sunta hai? `publish` phir us taiyaar list ko call karta hai. Dhoondhna aur call karna alag hain, isliye handler bus ke saath kuch bhi kare, round nahi bigadta.

```text
   Event            EventBus                       «interface»
  type, text  <---  addType, publish  -------->      Handler
                    subscribe, unsubscribe  0..*   handle(event)
                        |                            ^       ^
                        | type -> parent             |       |
                        | type -> subscriptions   Logger    Once
                                                  (the program's)
```

## Code likho

Ek `EventBus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d + h) for a publish, d types on the way up, h subscriptions there hai aur extra space O(types + subscriptions) hai.

Aam galti: Live list par chalte chalte handlers ko call karna. Sab theek chalta hai jab tak koi khud ko unsubscribe na kare, aur tab uska padosi chupchaap event kho deta hai.

**Pehle tay karo ki event kis kis ko milega, phir call karo.**
