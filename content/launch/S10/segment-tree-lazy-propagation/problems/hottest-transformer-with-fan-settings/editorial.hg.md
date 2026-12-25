## Samasya

**Transformers ko unki fan setting ke rate se garam karo, ranges par setting badlo aur range ka sabse garam batao.**

```text
Input      Output
3 5        50
5 2 -1     60
50 40 45   60
2 0 1
3 1 3
1 1 3 4
3 1 3
2 1 2 2
3 2 3
```

Doosra transformer ghante ka 5 garam hota hai aur chaar ghante me pehle se aage nikalkar 60 par pahunchta hai.

## Samasya samjho

- Ghanton ka asar har transformer par ek jaisa nahi: us waqt ki fan setting par tika hai.
- Fan badalne se temperature wahi rehta hai, sirf aage ke ghante badalte hain.
- Rate negative ho sakta hai, to temperature gir bhi sakta hai.

> **Note:** Jo abhi sabse garam hai, wo agle load ke baad sabse garam na bhi rahe.

## Hal tak pahuncho

### Example 1: aage nikalna

Rates 0, 4, 1 hain. Do transformers 20 (setting 0) aur 12 (setting 1) par hain. Node setting 0 ke liye 20 aur setting 1 ke liye 12 rakhta hai. 3 ghante baad values 20 aur 24 hain, to leader badal gaya. Phir dono ko setting 2 par karo: do class ek ban jati hain aur node 24 rakhta hai.

**Kyun ye example?** Load ke beech leader badal jata hai. Ek hi stored maximum se ye pata nahi chalta.

### Brute force

Har temperature aur setting rakho aur har operation par poori range chalo, jo 900 million steps tak jata hai.

### Optimal

Ek setting wale transformers hamesha barabar badalte hain, to har setting ka sabse garam hi matter karta hai. Node me teen maximum rakho. Tag batata hai ki poore node ke saath kya hua: har purani setting ke liye nayi setting aur mili garmi. Load setting wahi rakhta hai aur `rate[s] * h` jodta hai. Fan badlaav teeno settings ko `s` par bhejta hai, gain zero. Do setting ek par aayein to bada lo. Purane tag ko naye se jodne ke liye naye tag ko us setting par padho jahan purana tag chhodta hai: wahi gain jodo aur wahi target lo. Har operation O(log n) hai.

## Code likho

Input padho, `hottest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hottest-transformer-with-fan-s-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: Naya gain original setting se padhna. Use purane tag ke baad wali setting se padhna hota hai.

**Jab states kam hon, to har state ka jawab alag rakho aur tag ko state se state ki table banao.**
