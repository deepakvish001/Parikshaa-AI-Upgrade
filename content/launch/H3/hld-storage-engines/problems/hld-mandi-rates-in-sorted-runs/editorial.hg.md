## Samasya

**Rates jaldi lo, unhe sorted runs me likho, aur sabse naya rate kam looks me dhoondho.**

```text
Input           Output
11              18 0
2               35 1
put tomato 30   25 1
put onion 25    none 1
put potato 18   none 2
get potato
put potato 20
put tomato 35
get tomato
get onion
get pea
get rice
```

`tomato` dono runs me hai, 30 aur 35 ke saath. Naya run pehle padha jaata hai aur ek look me 35 deta hai. `rice` dono runs ke pehle aur aakhri naam ke beech aata hai, isliye dono dekhne ke baad hi pata chalta hai ki wo nahi hai.

## Samasya samjho

- Run kabhi badalta nahi, isliye purana rate disk par rehta hai. Padhne ka kram tay karta hai ki kaunsa ginti me hai.
- Put sirf memory ko chhoota hai, aur kabhi kabhi ek lamba write disk par jaata hai.
- Jo crop hai hi nahi wahi mehenga hai: chalna kahin rukta nahi.

> **Note:** Run ka pehla aur aakhri naam memory ke do shabd lete hain, aur jab crop unme fit na ho to har baar ek dheema read bachate hain.

## Hal tak pahuncho

### Example 1: ek crop jo baar baar badalta hai

`limit` 2 lo. `dal` 90 par put hota hai, phir 92, 94 aur 96 par. Table me ab bhi ek crop hai, isliye kuch nahi likha jaata. Phir `rice` aata hai: ab do crops hain, aur ek run jaata hai jisme `dal` 96 aur `rice` hain.

**Kyun ye example?** 90, 92 aur 94 wale rates ka ek bhi write nahi laga. Ye memory table ka tohfa hai, aur puts ginne par ye kho jaata hai.

### Brute force

Har sawaal par puts ki poori history ko phir runs me kaato. 2000 lines par theek hai; poore season ke rates par nahi.

### Optimal

Table ko dictionary rakho. Jab usme `limit` crops hon, sort karo, likho, uske dono ends note karo aur khaali table se shuru karo. `get` pehle table se poochta hai, phir ends par ulta chalta hai; jahan crop fit ho wahan ek look, aur pehla mila rate hi jawab hai.

## Code likho

Ek `RateStore` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per put besides the flush, O(runs) per get hai aur extra space O(limit + runs) hai.

Aam galti: Runs ko likhne ke kram me padhna. Tab pehla milne wala rate sabse purana hota hai, aur kisaan ko pichhle mahine ka daam dikhta hai.

**File ko kabhi mat badlo, sirf nayi likho, aur hamesha sabse nayi pehle padho.**
