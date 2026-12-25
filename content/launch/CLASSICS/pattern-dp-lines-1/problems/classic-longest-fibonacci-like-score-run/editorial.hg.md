## Samasya

**Kam se kam teen totals ki wo sabse lambi subsequence dhoondho jisme har pick pichhle do picks ka jod ho.**

```text
Input             Output
7                 5
2 3 4 5 8 13 20
```

Chain 2, 3, 5, 8, 13 paanch totals leti hai. Total 20, 8 + 13 nahi hai, isliye chain 13 par ruk jaati hai.

## Samasya samjho

- Picks notebook wala kram rakhte hain, aur beech ke totals chhod sakte hain.
- Do totals ki chain, chain nahi hai, to jawab kabhi 1 ya 2 nahi hota.
- List strictly badhti hai, isliye har value ek hi baar aati hai.

> **Note:** Aakhri do picks pata hon to agla pick tay hai. Yaani aakhri do picks chain ke baare me sab kuch bata dete hain.

## Hal tak pahuncho

### Example 1: ek der se banti chain

1, 4, 5, 9, 14 lo. 5 ke liye joda 1 aur 4, 3 ki chain deta hai. 9 ke liye joda 4 aur 5 use 4 tak badhata hai. 14 ke liye joda 5 aur 9 use 5 tak le jaata hai. Har step sirf apne joda ki chain dekhta hai.

**Kyun ye example?** Ek chain teen lookups se badhti hai, to state ek joda se agle joda par jaati dikhti hai.

### Brute force

Har joda ko shuruaat maanke agla jod list me dhoondhte jao. Karib 4.5 million jode hain aur har search 3000 totals padh sakti hai, jo bahut slow hai.

### Optimal

`length[j][k]` ko totals j aur k par khatam sabse lambi chain maano. k ko tay karo. Ek pointer sabse chhote total par aur doosra k se theek pehle rakho. Jod chhota ho to baayan pointer badhao; bada ho to daayan ghatao. Jod k wale total ke barabar ho to `length[j][k]` ko `length[i][j] + 1` karo, jahan naya joda 2 ginta hai. Joda (i, j) ka aakhri total chhota hai, to wo pehle hi poora ho chuka hai.

## Code likho

Input padho, `longestSumRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-longest-fibonacci-like-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: har aakhri total ke liye ek hi best chain rakhna. Alag doosre-aakhri pick wali chhoti chain baad me zyada lambi ho sakti hai.

**Jab agla element pichhle do par tika ho, to joda hi state banao.**
