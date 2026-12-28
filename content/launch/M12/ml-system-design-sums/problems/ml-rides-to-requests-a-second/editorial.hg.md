## Samasya

**Riders, calls aur bytes se average load, sabse busy ghante ka load aur disk ka size nikalo.**

```text
Input                                                          Output
1                                                              150.000000 1000.000000 220.320000
2 864000 3 10
10.00 500 30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
5.00 1000 7 0 0 0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 3 0 0 0 0 0
```

Barabar chalne wali service din bhar 100 per second deti hai aur doosri ghanta 18 mein 900, isliye average 150 hai par sabse busy ghanta 1000. Teen copies ke saath disk par 220.32 GB hai.

## Samasya samjho

- `shape` sirf anupaat batata hai: 1 aur 3 ki row ka matlab wahi hai jo 100 aur 300 ka.
- Zero ki row matlab barabar din, har ghante ka 1/24.
- `keep[i]` sabse zyada din hai jo service rakhti hai; nayi app kam rakhti hai.

> **Note:** Team sabse busy ghante ke hisaab se khareedti hai aur average ka fayda uthati hai. Dono ke beech ki doori hi wajah hai ki din mein machines jodi aur hatayi jaati hain.

## Hal tak pahuncho

### Example 1: do counter wali chai ki dukaan

7,200 log aate hain. Counter A har ek ko ek baar deta hai, sab ghanta 8 mein: 2 per second. Counter B bhi har ek ko ek baar, aadhe ghanta 8 mein aur aadhe ghanta 17 mein: dono mein 1 per second. Ghanta 8 mein 3 per second, ghanta 17 mein 1. Average 14,400 bhaag 86,400, lagbhag 0.17.

**Kyun ye example?** Yahan sabse busy ghanta average ka 18 guna hai, isliye average se plan karna har subah fail hota.

### Brute force

Har ghanta aur har service dekho aur jodo. Ye services ki ginti ka 24 guna hai, pehle se tez.

### Optimal

Har row ko uske jod se divide karke din ke hisse nikalo, khaali row ke liye 1/24. Ek din ki requests aur is table ka matrix product har ghante ka load deta hai. Sabse bada lo aur 3600 se divide karo. Disk matlab requests guna bytes guna `days` aur `keep` mein se chhota, sabka jod, guna `copies`.

## Code likho

Input padho, `daily_load` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(24 k) hai aur extra space O(24 k) hai.

Aam galti: Services ke peaks ko jod dena. Wo peak tabhi hai jab sab ek hi ghante mein busy hon.

**Pehle jodo, sabse bada baad mein lo.**
