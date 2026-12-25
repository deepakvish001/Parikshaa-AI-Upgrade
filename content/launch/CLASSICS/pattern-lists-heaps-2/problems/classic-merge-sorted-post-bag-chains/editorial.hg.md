## Samasya

**`k` sorted chains ko links badal kar ek sorted chain banao.**

```text
Input             Output
4                 110001 302001 400001 560001 700001
2 110001 560001
1 400001
0
2 302001 700001
```

Fronts 110001, 400001 aur 302001 hain. 110001 liya jaata hai aur 560001 us chain ka front banta hai. Phir 302001, 400001, 560001 aur 700001 aate hain.

## Samasya samjho

- Har chain uske pehle node se di jaati hai, aur khaali chain bina node ke.
- Sirf `next` links badalte hain; parcels wahi nodes rehte hain.
- Barabar PIN codes saare rehne chahiye.

> **Note:** Juda hua node abhi bhi apni chain me point karta hai. Tumhara agla link, ya chain ka khaali aakhir, ise theek kar deta hai.

## Hal tak pahuncho

### Example 1: teen chhoti chains

Chains 4 phir 9, sirf 6, aur 5 phir 7 lo. Fronts 4, 6 aur 5 hain. 4 lo, to 9 aata hai. Phir 5, to 7 aata hai. Phir 6, 7 aur 9. Result 4, 5, 6, 7, 9 hai.

**Kyun ye example?** Isse dikhta hai ki ek chain ka front der tak ruk sakta hai jab doosri chains kai parcels deti hain.

### Brute force

Har PIN code array me copy karke sort karo, O(N log N) me. Line sahi print hoti hai, par sorted chains ka fayda nahi milta aur O(N) extra space lagta hai.

### Optimal

Agla parcel front nodes me sabse chhota hai. Un fronts ko min-heap me rakho, ek nikaalo, tail se jodo, aur uska next node daalo. Heap me kabhi k se zyada nodes nahi hote, to time O(N log k) hai. Interviewer bina heap ke pooch sakta hai: chains ko jodon me round dar round merge karo, time wahi aur extra space O(1).

## Code likho

Input padho, `mergeBags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-merge-sorted-post-bag-run]]

Time complexity O(N log k) hai aur extra space O(k) hai.

Aam galti: chains ko ek ke baad ek badhte result me jodna, jisme N guna k steps lag sakte hain.

**Kai sorted lists merge karni hon to heap me sirf unke fronts rakho.**
