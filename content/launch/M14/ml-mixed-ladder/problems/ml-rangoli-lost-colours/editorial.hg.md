## Samasya

**Kam known dots se, anjaan kism ke gol pattern ke har pooche gaye dot ko rang do.**

```text
Input             Output
1                 0 1 0 1
6 4 0.000 0.000
1.000 0.000 0
0.000 -2.000 0
-1.500 0.000 0
5.000 0.000 1
0.000 -6.000 1
-6.500 0.000 1
0.000 1.500
5.500 0.000
-1.000 -1.000
4.000 4.000
```

Dots ko doori ke kram mein rakho to rang ek hi baar badalta hai, isliye doori faisla karti hai: 1.5 aur 1.41 andar ki ring mein hain, 5.5 aur 5.66 bahar ki ring mein.

## Samasya samjho

- Peg diya hua hai aur har case mein alag hai.
- Rang ek jagah nahi hai: wahi rang doosri rings ya petals mein wapas aata hai.
- Bar file ke saare pooche gaye dots ko saath ginta hai.

> **Note:** Wahi known dots nazariya chunte hain aur rang bhi dete hain. Yahan ye theek hai, kyunki chunne ke liye sirf do nazariye hain.

## Hal tak pahuncho

### Example 1: chhe dots

Doori 1, 2, 3, 4, 5, 6 aur rang 0, 0, 1, 1, 0, 0. Har dot ko baari baari chhupao: barabari par neeche wala lo, to sirf 3 aur 5 wale dots galat padosi ka rang lete hain, 2 galtiyan. Disha 4 galtiyan de to doori chuni jaati hai.

**Kyun ye example?** Isse dikhta hai ki achha nazariya bhi borders par galti karta hai, isliye nazariyon ki tulna hoti hai, unse perfect hone ki ummeed nahi.

### Brute force

Known dots ko doori ke kram mein, phir disha ke kram mein rakho aur rang ke badlaav gino. Shaant wala kram sahi nazariya hai.

### Optimal

Farsh par 100 dots ko poora area bharna padta hai, isliye gaps bade hain. Ek number ke saath saath wo paas paas khade hote hain. Peg se doori aur disha nikalo, har nazariye mein har known dot ka sabse paas wala padosi khud ko chhod kar dhoondho, aur kam galti wala nazariya rakho. Disha ka gap, gap aur poore chakkar minus gap mein se chhota wala hai.

## Code likho

Input padho, `lost_colours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) n) hai aur extra space O((n + m) n) hai.

Aam galti: Doori aur disha ko ek hi nearest neighbour search mein daal dena. Jo number kaam ka nahi, wo achhe padosiyon ko door kar deta hai.

**Labels kam hon to sahi coordinates, zyada taakatwar model se zyada kaam aate hain.**
