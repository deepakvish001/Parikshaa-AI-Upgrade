## Samasya

**Object ka behaviour badle bina uske har action ko kaise note karein?**

```text
Input           Output
7 100 2         100 | get balance
4               150 | get deposit; get balance; set balance 150 ok; get visits; set visits 3 ok; get balance
get balance     ok | set nominee 3 ok
pay 50          no | has phone no
set nominee 3   balance=150 visits=3 id=7 nominee=3
has phone
```

`pay 50` pehle view se `deposit` padhta hai. Phir method `this` = view ke saath chalta hai, isliye `balance` aur `visits` ki read aur write phir se traps se guzarti hai.

## Samasya samjho

- Log wahi dikhata hai jo sach mein hua, isliye mana hua write `no` par khatam hota hai.
- View par call hua method view par kaam karta hai, peeche wale account par nahi.

> **Note:** har trap ka `Reflect` mein same arguments wala jodidaar hai.

## Hal tak pahuncho

### Example 1: aisa write jo account mana karta hai

Locked `id` mein 8 likho. `set` trap `Reflect.set` call karta hai, jo write try karke `false` deta hai. Trap `set id 8 no` push karta hai aur `false` return karta hai. Agar wo `true` return karta, to JavaScript `TypeError` deta, kyunki proxy ye jhooth nahi bol sakta ki usne locked field badal diya.

**Kyun ye example?** `Reflect` ka jawab hi log ka shabd hai aur trap ki return value bhi.

### Brute force

`read(name)` aur `write(name, value)` wala object likho jo log karke account use kare. Wo sirf apni calls dekhta hai. `view.balance` likhne wala code, aur `deposit` ke andar `this.balance`, uske paas se nikal jaate hain.

### Optimal

`Proxy` language ke operations ko hi pakadta hai. `get` mein naam log karo aur receiver ke saath `Reflect.get` return karo. `set`, `deleteProperty` aur `has` mein pehle `Reflect` wala jodidaar call karo, phir uska jawab log karke return karo. Method call ke liye kuch extra nahi chahiye: jo function aap return karte ho wo view par call hota hai, to uska `this` view hota hai.

## Code likho

Input padho, `watched` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `get` trap mein functions ko account se bind kar dena; phir method chupchaap kaam karta hai aur log ki paanch lines gayab.

**Operation ko trap karo, `Reflect` se karwao, aur uska jawab batao.**
