## Samasya

**Laane layak saare links rakho, aur khaali worker ko wo sabse achha page do jiski machine se abhi poocha ja sakta hai.**

```text
Input                    Output
14                       queued
3 2 5                    queued
host school.in m1        queued
host gram.in m2          seen
add school.in/fees 5 1   deep
add school.in/home 9 0   school.in/home
add gram.in/map 1 0      gram.in/map
add school.in/fees 7 1   -
add school.in/old 8 3    -
take 0                   school.in/fees
take 0
take 1
ok 4
take 6
take 7
```

0 par priority 9 ka page jaata hai. Agla sabse achha page usi machine par hai, isliye doosre worker ko `m2` ka priority 1 wala page milta hai. 6 par machine `m1` abhi aaram me hai; 7 par wo free hai.

## Samasya samjho

- Seen url se tay hota hai, limit site ki hai, pause machine ka hai. Ye teen alag keys hain.
- Calendar ke agle mahine ke links kabhi khatam nahi hote. Depth aisi chain ko rokti hai, aur limit us site ko jo chaudai me endless hai.
- Busy jawab ka matlab hai ki kam aao, isliye pause badhta hai.

> **Note:** Yahan kuch sota nahi. Machine isliye free hoti hai ki baad ka `take` do samay milata hai.

## Hal tak pahuncho

### Example 1: do sites, ek machine

`gap` 2 lo, `a.in` aur `b.in` dono `m1` par. `a.in/p` 0 par jaata hai, aur `m1` ka kuch aur nahi ja sakta. 1 par wo busy hai, isliye pause 4 aur `m1` 5 se free. 5 par `a.in/p` phir jaata hai. 6 par safal, pause 2, aur `b.in/p` 8 par ja sakta hai.

**Kyun ye example?** Har site ki alag ghadi hoti to `b.in/p` 0 par hi chala jaata, jabki machine pehle se mushkil me hai.

### Brute force

Har sawaal par saare pages dekho aur log padhkar jaano ki kaun free hai. 2000 lines par ek jawab ke liye 2000 tak kadam.

### Optimal

Har machine ko uske intezaar karte pages ka heap, uska pause aur free hone ka samay do. `take` free machines ke heap tops milata hai, isliye intezaar machine ke paas rehta hai aur kisi worker ko nahi rokta. Har queue hue url ki entry rakho: busy page usi entry ke saath wapas aata hai, yaani apni purani jagah ke saath.

## Code likho

Ek `Frontier` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M + log q) per take, for M machines hai aur extra space O(q) hai.

Aam galti: Saare pages ki ek queue rakhna aur uske pehle page ka intezaar karna. Thodi si badi machines ke paas zyadatar pages hain, isliye jaldi hi saare workers unke saamne khade hote hain.

**Har niyam ke liye poocho ki wo kis par lagta hai, url, site ya machine, aur use usi key ke neeche rakho.**
