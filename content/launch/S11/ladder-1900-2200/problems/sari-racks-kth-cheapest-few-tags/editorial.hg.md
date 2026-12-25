## Samasya

**m sorted racks me k-wa sabse sasta price zyada se zyada 2500 reads me nikaalo.**

```text
Input           Output
3 7             35
4 10 20 30 40
3 15 25 35
3 5 50 60
```

Dason price kram me 5, 10, 15, 20, 25, 30, 35, 40, 50, 60 hain, to 7-wa 35 hai.

## Samasya samjho

- Har rack sorted hai, to ek tag apne se pehle wali saari saris ke baare me batata hai.
- `ask` calls gine jate hain, dobara puche hue bhi.
- `k` limit se bahut bada ho sakta hai.

> **Note:** Saare racks par price ko binary search karne me hazaron-hazar reads lagte hain, aur ek-ek merge me `k`.

## Hal tak pahuncho

### Example 1: teen chhoti racks

Racks 2 9 9, 4 6 7 aur 1 8 8, k = 4. Teen racks se step 1 milta hai. Heads 2, 4, 1: 1 hatao, k = 3. Heads 2, 4, 8: 2 hatao, k = 2. Heads 9, 4, 8: 4 hatao, k = 1. Heads 9, 6, 8: sabse chhota 6 hai, aur wahi jawab hai.

**Kyun ye example?** Isse dikhta hai ki hatane ke baad sirf ek naya tag padhna padta hai.

### Brute force

Saare prices padho, sort karo aur k-wa lo. Isme 60000 tak reads lagte hain.

### Optimal

Maano a racks me saris bachi hain aur s, k/a se badi na hone wali do ki power hai. Har rack ka bacha hua s-wa tag padho (chhote rack par aakhri). Inme sabse chhote wala rack lo. Kisi doosre rack par us tag se sasti sari uski pehli s − 1 me hi hogi, to poore block ka rank zyada se zyada a·s ≤ k hai. Use hatao aur k ghatao. Sirf us rack ka naya read chahiye. s sirf ghatta hai, lagbhag 16 baar se zyada nahi, aur har size par lagbhag 2m reads lagte hain.

## Code likho

Input padho, `findPrice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sari-racks-kth-cheapest-few-ta-run]]

Time complexity O(m^2 log(k/m)) work, O(m log(k/m)) reads hai aur extra space O(m) hai.

Aam galti: do racks wale sawaal ki tarah k/2 ka step lena. Kai racks me tab blocks k-wi sari se aage nikal jate hain.

**Jo jawab se pakka neeche hai use bade blocks me kaato, aur jo reads dobara kaam aayein unhe rakho.**
