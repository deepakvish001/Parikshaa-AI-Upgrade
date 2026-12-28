## Samasya

**Table ka rank, uske sabse chhote best weights, aur kaunse weights pakke hain, ye nikalo.**

```text
Input      Output
1          2
3 3        5.000000000 5.000000000 3.000000000
1 1 0 10   0 0 1
1 1 1 13
2 2 0 20
```

Barabar columns ka jod 10 hai, aur 5 aur 5 kisi bhi aur baantware se chhota hai. Row 2 ke extra 3 ko akela teesra column samjhata hai.

## Samasya samjho

- Do best vectors ki predictions hamesha ek jaisi hoti hain, sirf weights alag hote hain.
- Judwa columns ko sabse chhote vector mein barabar weights milte hain.
- Dohraaye hue column ka bada weight uske mahatva ke baare mein kuch nahi kehta.

> **Note:** Computer ko singular values mein exact zero lagbhag kabhi nahi milta. Dohraaye hue columns par use 0.0000000000001 ke paas ki dhool milti hai, isliye limit chahiye.

## Hal tak pahuncho

### Example 1: ek column aur uska dugna

Column 2, column 1 ka dugna hai aur akele column 1 ka best weight 5 hai. w1 + 2 * w2 = 5 wale saare pairs best hain. Pair (5, 0) ki lambai 5 hai, pair (1, 2) ki 2.24, aur wahi sabse chhoti hai, kyunki (1, 2) seedha numbers (1, 2) ki disha mein hai.

**Kyun ye example?** Isse dikhta hai ki sabse chhota chunaav lambe column ko zyada weight deta hai.

### Brute force

Equations ko exact fractions se reduce karo. 60 columns par fractions saikdon digits ke ho jaate hain aur kaam dheema padta hai.

### Optimal

Patla SVD lo. Limit se upar wali singular values gino: wahi rank hai. `y` ko `U` ki rakhi dishaaon mein ghumao, rakhi values se divide karo aur `V` se wapas ghumao. Nishaan ke liye `V` ke rakhe hisse ki har row ke squares jodo; jod 1 ho to weight hil nahi sakta.

## Code likho

Input padho, `smallest_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d * min(n, d)) hai aur extra space O(n * d) hai.

Aam galti: Har us singular value se divide karna jo bilkul zero nahi hai. Neeche dhool ka ek kan billion jitne weights bana deta hai.

**Sirf usse divide karo jo sach mein hai, aur sirf un weights par bharosa karo jo hil nahi sakte.**
