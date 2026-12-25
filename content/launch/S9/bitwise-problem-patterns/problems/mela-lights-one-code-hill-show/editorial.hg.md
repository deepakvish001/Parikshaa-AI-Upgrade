## Samasya

**Sabse chhota `x` batao jisse saari values XOR `x` ek peak tak strictly badhein aur phir strictly ghatein.**

```text
Input        Output
5            4
4 5 1 13 3
```

Sample 1 me code 4 se 0, 1, 5, 9, 7 banta hai. 9 tak har kadam badhta hai aur aakhri kadam ghatta hai. Isse chhota koi code ye nahi karta.

## Samasya samjho

- Har bulb par wahi ek `x` lagta hai.
- Peak pehla ya aakhri bulb bhi ho sakta hai.
- Barabar padosi har `x` ke liye barabar hi rehte hain.

> **Note:** Sabse chhote code ko values ke sabse upar wale bit se upar ka bit kabhi nahi chahiye.

## Hal tak pahuncho

### Example 1: ek baar me ek forced bit

2, 7, 4 lo. 2 aur 7 me sabse upar ka alag bit, bit 2 hai, aur 2 me wahan 0 hai. To "badho" x ka bit 2 ko 0 force karta hai, aur "ghato" 1. 7 aur 4 me sabse upar ka alag bit, bit 1 hai, aur 7 me wahan 1 hai: badhne par 1, ghatne par 0. Peak beech me ho to dono forced values 0 hain, to x = 0.

**Kyun ye example?** Isse dikhta hai ki har pair sirf ek bit ke baare me bolta hai.

### Brute force

Har code try karke line check karo. `10^9` tak ki values me ye lagbhag 10^9 codes hain, har ek 70000 bulbs ka.

### Optimal

Padosi `a` aur `b` ke liye bit `k` unka sabse upar ka alag bit ho. `a ^ x < b ^ x` theek tab sach hai jab `x` ka bit `k`, `a` ke bit `k` ke barabar ho. Peak `p` ke liye `p` se pehle ke pairs badhne chahiye aur `p` se aage ke ghatne. Right chalte hue prefix ke forced-1 aur forced-0 masks banao, suffix ke pehle se. Peak tab chalta hai jab jode hue dono masks overlap na karein, aur uska sabse chhota code forced-1 mask hai. Sab peaks ka minimum lo.

## Code likho

Input padho, `hillCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-lights-one-code-hill-show-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehla chalne wala peak le lena. Aage ka peak kam bits maang sakta hai.

**XOR ke baad tulna sirf ek bit ka sawaal hai.**
