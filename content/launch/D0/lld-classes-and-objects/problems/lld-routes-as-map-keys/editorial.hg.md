## Samasya

**Aisa route banao jo apne stops se pehchaana jaaye, us object se nahi jisme wo rakhe hain.**

```text
Input                       Output
7                           yes
make r1 3 pul bazaar mela   40
make r2 3 pul bazaar mela   1
same r1 r2
fare r1 40
ask r2
fare r2 45
fares
```

Dono routes ke teen stops ek hain, isliye `same` yes kehta hai aur kiraya 40 milta hai. `r2` ke naam par 45 rakhne se wahi badalta hai, aur ek entry rehti hai.

## Samasya samjho

- Map pehle hash poochta hai aur uske baad hi milata hai, isliye dono ka mel zaroori hai.
- Jo key map ke andar badal jaaye wo kho jaati hai: wo wahin padi hai jahan purane hash ne rakha tha.
- `withStop` aur `reversed` naye routes dete hain, jaise `3 + 1` se 3 nahi badalta.

> **Note:** Aise object ko value object kehte hain: content se barabar, kabhi na badalne wala.

## Hal tak pahuncho

### Example 1: do dost do parchiyon par school ka raasta likhte hain

Parchi 1 par gate, tree, school hai, aur parchi 2 par bhi: ek hi value. Parchi 2 mein stop jodne se chaar stops wali teesri parchi banti hai, aur parchi 1 aur 2 ab bhi barabar hain.

**Kyun ye example?** Kuch mitaya nahi gaya, isliye parchi 2 par bharosa karne wali koi cheez nahi bigadti.

### Brute force

Saare kiraye dhoondho aur ek ek stop milao. Sahi hai, par har baar poori list padhni padti hai, aur barabar routes ka niyam har zaroorat ki jagah phir likha jaata hai.

### Optimal

Constructor stops ki copy leta hai, aur koi method unhe nahi badalta. Equality do lists milati hai, hash usi list se aata hai. `stops()` copy deta hai, aur baaki do methods naya `Route` banate hain. Isliye key kabhi nahi hilti, aur koi bhi map use istemal kar sakta hai.

```text
   fares: map ---- key ----> Route   «value object»
   Route -> amount           - stops      own copy, never changed
                             + stops()          -> a new list
                             + withStop(stop)   -> a new Route
                             + reversed()       -> a new Route
                             + equality         from the stops
                             + hash (or key)    from the stops
```

## Code likho

Ek `Route` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a call on s stops hai aur extra space O(s) for a route hai.

Aam galti: Caller ki list hi rakh lena. Phir saare routes ek hi list baantte hain, aur har naya route purano ko badal deta hai, unhe bhi jo pehle se key hain.

**Value apne content se pehchaani jaati hai, isliye uska content kabhi nahi badalna chahiye.**
