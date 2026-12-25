## Samasya

**Kambalon ki wo sabse chhoti ginti batao jisse m rangon ke k-k kambal pakke ho jaayein.**

```text
Input     Output
4 3 2     13
5 2 4 6
```

Fail nikasi me sirf ek rang poora ho sakta hai. Wo rang 4 ke 6 aur baaki har rang ke 2 leti hai, kul 12. Isliye 13 chahiye.

## Samasya samjho

- Warden ko kuch nahi dikhta, to sabse kharab kismat maan kar chalo.
- Koi rang apne stock se zyada kambal nahi de sakta.
- Agar `m` se kam rangon me `k` kambal hain, to `-1` print karo.

> **Note:** Pigeonhole principle: 4 kabootar 3 khaanon me baithein to kisi khaane me kam se kam 2 honge. Yahan khaane rang hain.

## Hal tak pahuncho

### Example 1: teen rang

Stock 1, 6, 6 lo, k = 3 aur m = 2. Fail nikasi 1 leti hai, phir doosre rang ke 2, phir teesre ke saare 6: kul 9 kambal. 10th kambal doosre rang me hi jaayega aur use poora karega. Jawab 10 hai.

**Kyun ye example?** Ek rang itna chhota hai ki kabhi gina hi nahi jaata, isse dikhta hai ki endless stock wala formula yahan galat hai.

### Brute force

Poore liye jaane wale `m - 1` rangon ka har set try karo. Sets ki ginti bahut tezi se badhti hai.

### Optimal

Nikasi tab fail hoti hai jab zyada se zyada `m - 1` rang `k` tak pahunchein. Fail nikasi ko sabse badi banane ke liye har rang se `min(count, k - 1)` lo. Phir `m - 1` rang chuno aur unka sab kuch lo. Sabse zyada extra wale chunne se total sabse bada hota hai, kyunki chhota extra laane se kabhi fayda nahi. Isse ek kambal zyada ho to fail ho hi nahi sakta. `m` se kam rangon me `k` ho to saare kambal bhi kaam nahi karte.

## Code likho

Input padho, `fewestPicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-blankets-certain-run]]

Time complexity O(c log c) hai aur extra space O(c) hai.

Aam galti: `(k - 1) * c + 1` likhna aur bhoolna ki kisi rang me `k - 1` se kam kambal bhi ho sakte hain.

**Pakka karne ke liye sabse badi fail choice dhundo aur ek jodo.**
