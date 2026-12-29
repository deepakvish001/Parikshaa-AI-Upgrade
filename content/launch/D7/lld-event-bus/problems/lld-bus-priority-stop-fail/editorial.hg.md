## Samasya

**Handlers ko priority se call karo, aur rokne ko aur fail hone ko alag rakho.**

```text
Input               Output
6                   1
log diary 2         2
stop guard 5 rain   3
log bell 8          bell
emit tea            guard
emit rain           diary
failures            3 0 no
                    bell
                    guard
                    2 0 yes
                    -
```

`rain` bell aur guard tak pahunchta hai. Guard `true` return karta hai, isliye 2 call hue aur diary reh jaati hai.

## Samasya samjho

- Rokna ek faisla hai: handler apni return value se batata hai.
- Fail hona ek haadsa hai: bus likh leta hai, aur kisi aur ka nuksaan nahi hota.
- Number batata hai kaun si subscription fail hui, chahe wo kab ki khatam ho chuki ho.

> **Note:** Handlers ek doosre ko nahi jaante. Unhe jo jodta hai, yaani kram aur rukna, wo bus mein rehta hai.

## Hal tak pahuncho

### Example 1: school ki subah ki ghanti

Teen handlers, priority 7, 7 aur 3. Pehla throw karta hai, doosra `false` return karta hai, teesra `true`. Report hai 3 call hue, 1 fail, ruka haan.

**Kyun ye example?** Ek hi round mein call ke khatam hone ke teeno tareeke dikhte hain.

### Brute force

Har `publish` par sort karo. Chalta hai, par har event par wahi kram phir nikalta hai, jabki wo tabhi badalta hai jab koi aata ya jaata hai.

### Optimal

`subscribe` naye ko uski jagah par rakh deta hai, isliye `publish` ek chhota loop hai: gino, call karo, nateeja dekho. `try` mein sirf ek call hai. `Report` teeno jawab saath le jaata hai, aur `failures()` copy deta hai, isliye bus ki yaaddasht uski apni rehti hai.

```text
     EventBus                       «interface»
   subscribe, cancel  ---------->     Handler
   publish, failures      0..*    handle(event): stop?
        |                            ^    ^    ^
        | makes                      |    |    |
        v                          Log  Stop  Break
      Report                       (the program's)
   called, failed, stopped
```

## Code likho

Ek `EventBus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) for a publish, O(h log h) for a subscribe hai aur extra space O(h + failures) hai.

Aam galti: Poore loop ke aas paas ek hi `try`. Bus crash nahi hota aur sab theek lagta hai, par kharab handler ke baad wale sab chupchaap reh jaate hain.

**Failure ko uski wajah ke jitna paas ho sake pakdo, aur baaki ko kaam karne do.**
