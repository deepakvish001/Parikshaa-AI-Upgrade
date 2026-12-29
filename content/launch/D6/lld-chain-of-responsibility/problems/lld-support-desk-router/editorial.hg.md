## Samasya

**Har ticket us pehle desk ko do jo use leta hai, aur baaki ko retry tak rakho.**

```text
Input                          Output
8                              asha
agent asha 9 17 5 card login   rest
route t1 card 3                rest
route t2 login 3               3
route t3 bus 1                 asha
load asha                      none
close t1                       t2 t3
close t9
waiting
```

Asha weight 3 wala `t1` leti hai. `t2` se uska load 6 ho jaata, aur `t3` ka topic doosra hai, isliye dono `rest` mein jaate hain. `t9` kabhi khula hi nahi tha, isliye use band karne par `none` milta hai.

## Samasya samjho

- Offer ek hi call mein poochhta bhi hai aur leta bhi, isliye sawaal aur jawab ke beech kuch nahi badal sakta.
- Mana karne par desk mein koi nishaan nahi rehta.
- Waiting desk line ke bahar khada hai: `retry` ticket ko usi jagah offer na kare jahan se wo aaya hai.

> **Note:** Aakhri desk se har ticket ko jagah milti hai, isliye `route` kabhi fail nahi hota.

## Hal tak pahuncho

### Example 1: Shanivaar ko repair ki dukaan

Ek worker 4 tak ke load ke phone leta hai. 3, 2 aur 1 ke kaam aate hain. Pehla aur teesra le liya jaata hai, doosra wait karta hai. Pehla kaam band hone par retry worker ko waiting wala deta hai, aur load 3 hota hai.

**Kyun ye example?** Chhota kaam bade se aage nikal jaata hai, isse dikhta hai ki har ticket alag se parkha jaata hai.

### Brute force

Router khud topics, hours aur loads padhe aur tay kare. Phir usme har kism ke desk ka har niyam aa jaata hai, aur robot ke liye, jiske paas na topics hain na hours, alag branch chahiye.

### Optimal

Teeno niyam `Agent.offer` mein rakho. Router ke paas `Desk` ki list, waiting desk, aur khuli id se uske desk tak ka map hai. Ek private kadam line par chalta hai, aur `route` aur `retry` dono usi ko istemal karte hain. Map se `again` aur `close` ka jawab turant milta hai. Clock bahar se diya jaata hai aur har offer par padha jaata hai, isliye tests koi bhi ghanta set kar sakte hain.

```text
                 «interface»
    Router ------> Desk              «interface»
  add, route  0..* name, offer,        Clock
  close, retry     finish              hour()
      |           ^   ^   ^              ^
      |           |   |   |              |
      | 1         | Robot +--- Agent ----+
      +-----> Waiting           load()
               ids()
        Robot is the program's desk
```

## Code likho

Ek `Agent, Waiting, Router` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) for a ticket, O(w · d) for a retry over w waiting tickets hai aur extra space O(t) for t open tickets hai.

Aam galti: Retry mein naye desk ka naam likhna bhool jaana. Sab theek lagta hai jab tak ticket band nahi hota: agent ka load phir kabhi kam nahi hota.

**Har desk apna faisla khud kare, aur router sirf kram aur kiske paas kya hai yaad rakhe.**
