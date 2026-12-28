## Samasya

**Gaane ki lines shabd by shabd badhao, har round mein kuch hi rakho, aur apni length ke hisaab se sabse achhi finished line return karo.**

```text
Input            Output
1                -80.000000 2 1 2
3 0 2 2 5 1
-900 -100 -160
-900 -40 -60
0 0 0
```

Dono finished lines ka total -160 hai. Ek mein ek shabd hai, doosri mein do, isliye doosri ka score -80 hai aur wo jeetti hai.

## Samasya samjho

- Totals poore numbers hain, isliye round ke ties exact hain.
- Jo line khatam hoti hai wo round ki ek jagah leti hai.
- Round ke andar lines chunne mein length ka rule kabhi nahi lagta.

> **Note:** Ye khoj sabse achhi line chhod bhi sakti hai. Jo raasta shuru ke round mein chhoot gaya wo wapas nahi aata, chahe uska baaki hissa kitna bhi achha ho.

## Hal tak pahuncho

### Example 1: do shabd aur ek end mark

Width 1 ke saath `start` se: shabd 1 ki cost 30, shabd 2 ki 35, isliye shabd 1 rehta hai. Shabd 1 se aage har raasta kam se kam 90 ka hai, par shabd 2 ke baad end 5 ka hai. Width 1 ka ant -120 par hota hai, width 2 ko -40 bhi dikhta hai.

**Kyun ye example?** Ek extra jagah behtar line bachane ke liye kaafi thi.

### Brute force

300 shabdon se 20 shabd ki saari lines likhna namumkin hai. Ek round mein bhi har nayi line copy nahi karni chahiye, jab rakhni kuch hi hain.

### Optimal

Open lines ke totals ko table ki unki rows mein jodo. Is flat table ka stable sort, sabse bada pehle, tie rule ko khud nibhata hai, kyunki jagah pehle open line aur phir shabd ke kram mein hain. Pehli `width` jagahon ko finished aur open mein baanto. Aakhri round ke baad length ki power se bhaag do aur pehla sabse bada lo.

## Code likho

Input padho, `finish_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit · width · V · log(width · V)) hai aur extra space O(width · (V + limit)) hai.

Aam galti: Pehli finished line par ruk jaana. Wo aksar sabse chhoti hoti hai, aur length ka rule baad wali ko pasand kar sakta hai.

**Kuch raaste khule rakho, finished ko alag karo, aur ant mein barabari se tulna karo.**
