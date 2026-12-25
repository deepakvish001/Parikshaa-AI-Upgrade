## Samasya

**Kam se kam nayi sorting machines lagao taaki har busy office ko r sadak ke andar ek mile.**

```text
Input         Output
7 1           1
1 2 3 3 1 6
0001101
0000001
```

Office 7 apni machine se serve hota hai. Office 4 aur 5 busy hain aur dono office 3 se ek sadak door hain, to office 3 par ek nayi machine kaafi hai.

## Samasya samjho

- Pehle se lagi machines muft hain.
- Doori sadkon me gini jaati hai.
- Jo office busy nahi use machine nahi chahiye.

> **Note:** Kyunki `up[i] < i` hai, n se 1 tak jaane par har child apne parent se pehle handle hota hai.

## Hal tak pahuncho

### Example 1: reach ek wali line

5 offices ki line lo, sab busy, r = 1 aur koi machine nahi. Sabse gehra office intezaar karta hai; office 4 par wo theek 1 neeche hai, to wahan machine lagao. Wo 3, 4 aur 5 ko serve karti hai. Office 2 intezaar karta hai, aur office 1 par doosri machine lagti hai. Jawab 2.

**Kyun ye example?** Isse pata chalta hai ki machine jitni upar ho sake utni upar kyun lagti hai.

### Brute force

Offices ka har set try karo, chhote pehle, aur dooriyan check karo. 100000 offices me sets bahut zyada hain.

### Optimal

Har office ke liye `wait` rakho, yaani neeche ke bina machine wale sabse door busy office ki doori, aur `near`, neeche ki sabse paas machine ki doori. Agar `wait + near` `r` tak hai, to wo machine sab intezaar walon ko serve karti hai. Warna agar `wait` `r` ke barabar hai, to yahi aakhri office hai jo madad kar sakta hai, to yahan machine lagao. Head office par kuch bacha ho to ek lagao. Phir parent ko `wait + 1` aur `near + 1` do, maximum aur minimum rakhte hue.

## Code likho

Input padho, `newMachines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-sorting-machines-within-r-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle busy office par hi machine lagana, jitna upar ja sakte the utna na chadhna.

**Tree cover karne ke liye leaves se upar chalo aur aakhri mauke tak ruko.**
