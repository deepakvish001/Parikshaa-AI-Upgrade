## Samasya

**Har roll ke baad lights off pakka kaise karein, aur overtime sab kuch kaise replace kare?**

```text
Input    Output
3 10     on roll off -> print take 1
5 ok     on roll off -> retake: blur on take 2
8 blur   on roll off -> pack up
12 ok
```

Take 1 aur 2 mein 5 aur 8 minute lagte hain, dono 10 ke andar, isliye text aur retake waise hi aate hain. Take 3 mein 12 minute lagte hain, to `finally` `pack up` return karta hai aur achha text chala jaata hai.

## Samasya samjho

- `finally` `try` aur `catch` ke baad chalta hai, tab bhi jab wo return ya throw karein.
- `catch` ke andar `throw e` usi error ko aage bhejta hai.
- `finally` ka `return` pehle ki har cheez par jeetta hai.

> **Note:** overtime roll ke baad hi pata chalta hai, isliye use `finally` ke andar poochho.

## Hal tak pahuncho

### Example 1: lamba take aur bijli gayab

Maano limit 15 hai aur take 40 minute ka hai jisme power cut hota hai. `on` record hota hai, phir `roll`, jo throw karta hai. `catch` name `PowerCut` dekh kar use dobara throw karta hai. Error ke bahar jaane se pehle `finally` chalta hai: `off` record hota hai, `overtime()` true hai aur `finally` `pack up` return karta hai. Caller ko ek normal text milta hai, koi error nahi.

**Kyun ye example?** `finally` ke return ne wo error phenk diya jo bahar nikal hi raha tha.

### Brute force

Result aur error do variables mein rakho, `try` block ke baad lights off karo, phir `if` lines se tay karo ki return karna hai ya throw. Chalta hai, par koi naya early return jodne par safai aasani se chhoot jaati hai.

### Optimal

`try` aur `catch` se seedha return karo, aur jo error handle nahi karna use dobara throw karo. `lightsOff` ko `finally` mein rakho, taaki koi raasta usse bach na sake. Uske baad `pack up` tabhi return karo jab `overtime()` true ho. False ho to `finally` bina return ke khatam hota hai aur pehla faisla bana rehta hai.

## Code likho

Input padho, `shoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: har case mein `finally` se `return` likhna, jo errors aur pehle ke results chupchaap mita deta hai.

**Safai `finally` mein karo, aur usse return tabhi karo jab sach mein faisla badalna ho.**
