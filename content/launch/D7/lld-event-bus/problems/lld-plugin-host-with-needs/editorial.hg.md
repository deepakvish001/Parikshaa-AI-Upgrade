## Samasya

**Har plug-in ko uski zarooraton ke baad chalao, unse pehle roko, aur failure ko wahin rakho jahan wo hai.**

```text
Input                  Output
6                      ok
add screen 0 1 power   ok
add power 0 0          +power
start                  +screen
state screen           power screen
stop power             running
state power            -screen
                       -power
                       screen power
                       off
```

Screen ko power chahiye, isliye pehle power aata hai; power rukta hai to screen us se pehle jaata hai.

## Samasya samjho

- `failed` matlab "maine koshish ki", `blocked` matlab "mujhe koshish karne nahi diya". Malik sirf failed wale ko theek karta hai.
- Gol ghera kisi ka failure nahi: koi start call nahi hua, isliye usme sab `blocked` hain.
- Start hone ka kram ek sach hai jo host ko yaad rakhna hai, dobara nikaalna nahi.

> **Note:** Plug-in sirf apni zarooratein batate hain. Wo ek doosre ko kabhi start ya stop nahi karte.

## Hal tak pahuncho

### Example 1: chhota radio station

`show` ko `mic` aur `net` chahiye; `net` ek baar fail hota hai. Host `mic` chalata hai, `net` ko fail hote dekhta hai aur `show` ko block karta hai. Agle start par `net` aata hai, phir `show`. `mic` rokne par pehle `show` rukta hai, aur `net` chalta rehta hai.

**Kyun ye example?** Isme ek failure hai, doosri koshish hai, aur aisa stop jo kisi ko akela chhod deta hai.

### Brute force

Saare plug-ins par tab tak ghoomo jab tak kuch naya start na ho. Samajhna aasaan hai, aur ghere apne aap khatam ho jaate hain, par kram chakkaron par tika hai, aur kuch kyun nahi chala ye der se pata chalta hai.

### Optimal

`bringUp` ka ek hi kaam hai: uske baad plug-in chal raha hai ya uski state batati hai kyun nahi. Tried naamon ka set ek call mein ek hi koshish hone deta hai, aur pehle se likha `blocked` ghere ko jawab deta hai. Rokne ke liye chalte huon ki list kaafi hai: zarooratein hamesha apne istemal karne walon se pehle khadi hain, isliye ek chakkar unhe chun leta hai, aur ulta padhne se kram milta hai.

```text
       PluginHost                          «interface»
  add, startAll, stop      0..*              Plugin
  stopAll, state, running  ------->   name, needs, start, stop
     |            |                            ^
     | state      | order of starting          |
     v            v                          Part (the program's)
  screen running  power, screen         start fails a few times
  printer blocked
```

## Code likho

Ek `PluginHost` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + n) for a start, p plug-ins with n needs in all hai aur extra space O(p + n) hai.

Aam galti: Add hone ke ulte kram mein rokna. Ye tab tak sahi lagta hai jab tak zarooratein pehle add hoti hain, jiska vaada kisi ne nahi kiya.

**Yaad rakho ki cheezein sach mein kis kram mein start hui, aur theek wahi ulta karo.**
