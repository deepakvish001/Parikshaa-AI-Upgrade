## Samasya

**Har audit ke liye wo booth gino jo hisse ke andar ke har padosi se aage hain.**

```text
Input     Output
4 2 1     0
5 8 8 3   1
1 4
3 4
```

Booths ke votes 5 8 8 3 hain aur d = 1. 1 se 4 me dono 8 ek doosre ko rokte hain, to koi topper nahi aur jawab 0 hai. 3 se 4 me booth 2 hat jaata hai, booth 3 booth 4 se aage hai aur jawab 1 hai.

## Samasya samjho

- Neighbourhood booth numbers me naapa jaata hai, har side d tak.
- Audit use kaat deta hai: hisse ke bahar ka bada booth matter nahi karta.
- Hisse ke andar barabar padosi ho to bhi haar hai.

> **Note:** Poori road ke toppers kaafi nahi, kyunki audit naye toppers bana sakta hai.

## Hal tak pahuncho

### Example 1: girti hui qataar

Votes 6 2 4 1 aur d = 2 lo. Booth 3 ke 4 votes hain. Uske left me kam se kam 4 wala sabse paas booth 1 hai, do jagah door, to booth 3 tabhi topper hai jab l 2 ya 3 ho. Right me koi nahi, to r 3 se 4 kuch bhi chalega. Audit 1 se 4 me topper sirf booth 1 hai. Audit 2 se 4 me booth 3 akela topper hai.

**Kyun ye example?** Booth 3 ki haar-jeet sirf is par hai ki booth 1 audit ke andar hai ya nahi.

### Brute force

Har audit me har booth ko 2d padosiyon tak milao. 50000 audits aur 50000 booths par ye limit se bahut aage hai, aur har audit par ek stack pass bhi billions steps leta hai.

### Optimal

Booth i ke liye har side ka sabse paas booth monotonic stack se nikaalo jiske votes kam se kam utne hon. Wo d se door ho to chhod do. Booth i theek tab topper hai jab l left wale ke baad aur i tak ho, aur r i ya aage aur right wale se pehle ho. Har booth (l, r) plane ka rectangle hai aur audit ek point. l ko left se right sweep karo, rectangles ko r ki range ki tarah Fenwick tree me jodo aur hatao, aur r par value padho.

## Code likho

Input padho, `localToppers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:local-toppers-on-an-audited-st-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: stack se barabar values bhi pop kar dena, jisse do barabar padosi dono gin liye jaate hain.

**Jab query badal deti hai ki kaun gina jaaye, to har element ko un queries ka set banao jo use ginti hain.**
