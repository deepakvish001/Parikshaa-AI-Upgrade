## Samasya

**Patient objects ke records kahan rakhein ki na patient unhe dikhaaye na vault?**

```text
Input                Output
1 7                  OK
ravi 4               OK
admit 0 1 12         1 fever
write 0 1 12 fever   DENIED
read 0 1 12          UNKNOWN
read 0 1 13          UNKNOWN
read 1 1 12          open 0
copy 1
read 0 2 12
```

Pehli teen commands sahi pin use karti hain. Pin 13 deny hota hai. Doosre hospital aur milti julti copy ke paas record nahi, kyunki record ek vault mein ek object ka hota hai.

## Samasya samjho

- Key object khud hai, uska naam ya bed nahi.
- Dono vaults alag hain, aur `move` record ko unke beech le jaata hai.
- Vault ki koi property hui to `open 0` wali line fail hoti hai.

> **Note:** frozen object nayi property chup chaap ignore karta hai, isliye patient par likhna chalta hi nahi.

## Hal tak pahuncho

### Example 1: ek jaise dikhne wale do patients

Patient 1 ko pin 3 se admit karo, phir `copy 1` se patient 2 banao. Patient 2 ka `read` alag key dhoondta hai, kuch nahi milta aur `UNKNOWN` aata hai. Naam aur bed se bani string key galti se patient 1 ka record de deti.

**Kyun ye example?** same contents hone se do objects ek key nahi bante.

### Brute force

Records ki ek list rakho jisme vault aur patient number ho, aur har command par usme dhoondo. Ye sahi hai par slow hai, aur list sabke liye khuli hai.

### Optimal

Class ke bahar ek `WeakMap` banao. Constructor mein `records.set(this, new WeakMap())` karo. Har method vault ka apna map leta hai aur usme patient object dhoondta hai. `move` doosre vault ka map padh sakta hai kyunki code usi module mein hai. WeakMap bhoole hue patient ko record ke saath free bhi hone deta hai.

## Code likho

Ek `Vault` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) a command hai aur extra space O(n + q) hai.

Aam galti: `this.records` rakhna, jisse data dikhta hai, ya naam aur bed se key banana.

**WeakMap ek private daraaz hai jiski keys khud objects hain.**
