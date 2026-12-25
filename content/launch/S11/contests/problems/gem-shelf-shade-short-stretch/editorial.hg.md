## Samasya

**Line ka sabse chhota hissa batao jisme kuch gems ka XOR `t` ho, aur uska start.**

```text
Input       Output
5 6         2 4
4 1 3 2 4
```

Code 6, 2 aur 4 se banta hai, jo gem 4 aur 5 hain. Kisi ek gem ka code 6 nahi, isliye length 2 se chhota nahi ho sakta.

## Samasya samjho

- Hissa tab chalta hai jab `t` uske codes ke XOR span me ho.
- Hisse ke andar koi bhi gems chhod sakte ho.
- Lamba hissa koi code nahi khota, isliye har right end ka ek sabse baad wala sahi left end hota hai.

> **Note:** Aam XOR basis bhool jaata hai ki uske codes kahan se aaye, isliye wo nahi bata sakta ki hissa kitna chhota ho sakta hai.

## Hal tak pahuncho

### Example 1: naya code purane ki jagah leta hai

Codes 5, 1, 4 aur `t` = 4 lo. Gem 1 ke baad basis me bit 2 par 5 hai. Gem 2, bit 0 par 1 rakhta hai. Gem 3 ka code 4 hai, jisme bhi bit 2 hai. Wo naya hai, to wo jagah le leta hai aur 5 neeche jaata hai: 5 XOR 4 = 1. Bit 0 par pehle se gem 2 wala naya 1 hai, to wahi rehta hai. Ab 4 akele gem 3 se banta hai, yaani length 1 ka hissa.

**Kyun ye example?** Aam basis 4 ko 5 aur 1 se banata aur gem 1 se 3 tak ka hissa batata, jo bahut lamba hai.

### Brute force

Har start se hissa badhao aur ban sakne wale saare codes rakho. 100000 gems par ye time limit se bahut bahar hai, set ki jagah basis rakho tab bhi.

### Optimal

Right end ko ek-ek gem aage badhao. Code ko uski position ke saath daalo. Har bit par, agar rakha hua code purana hai, to swap karo: naya code wahin rehta hai aur purana XOR hokar neeche jaata hai. Ab `l` ya usse aage position wale codes theek wahi span banate hain jo `l` se right end tak ka hissa banata hai. Isliye top bit se `t` banao aur use hui sabse chhoti position lo. Best ko tabhi badlo jab length strictly chhoti ho, isse pehla start bachta hai.

## Code likho

Input padho, `shortestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gem-shelf-shade-short-stretch-run]]

Time complexity O(30 · n) hai aur extra space O(30) hai.

Aam galti: code swap karna par uski position nahi, ya har bit ka pehla code hi rakhe rehna.

**Jab window matter kare, to basis me sabse naye vectors rakho.**
