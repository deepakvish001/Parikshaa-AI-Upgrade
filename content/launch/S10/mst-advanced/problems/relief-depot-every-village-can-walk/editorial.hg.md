## Samasya

**Depot ke liye sabse saste gaon chuno taaki har gaon apni limit ke andar ek tak pahunche.**

```text
Input       Output
5 4         12
2 0 5 1 5
4 9 3 6 2
1 2 2
2 3 5
3 4 1
4 5 4
```

Gaon 2 kahin nahi chal sakta, to 9 deta hai. Gaon 4 sirf gaon 3 aur 4 tak pahunchta hai, aur gaon 3 par 3 deta hai. Baaki har gaon in do depots me se ek tak pahunchta hai, to jawab 12 hai.

## Samasya samjho

- Har gaon ki apni limit hai, to groups gaon ke hisaab se alag hote hain.
- Depot har us gaon ko serve karta hai jiske group me wo ho.
- Kharcha 32 bits se bada ho sakta hai.

> **Note:** Gaon hamesha apne ghar par depot bana sakta hai.

## Hal tak pahuncho

### Example 1: bade group ke andar ek chhota group

Gaon 1, 2, 3 ek line me lo, raaston ki mushkil 2 aur 8, limits 2, 0, 9 aur kharche 4, 7, 1. Gaon 2 ko khud 7 dena hai. Gaon 1 gaon 2 tak pahunchta hai, jahan depot hai. Gaon 3 sab tak pahunchta hai. Total 7.

**Kyun ye example?** Sabse chhoti limit se majboor hua depot aas paas ke bade groups ko bhi serve karta hai.

### Brute force

Depot gaon ka har set try karke har gaon check karo. 15000 gaon par ye namumkin hai.

### Optimal

Gaon ka group uski limit tak ke raaston wala connected hissa hai. Aise do group kabhi aadhe overlap nahi karte: ya alag ya nested. To har sabse chhote group ke andar rakha depot uske upar ke saare groups ko serve karta hai, aur chhote groups alag hain, to har ek ko apna depot chahiye, sabse saste gaon me. Gaon limit se sort karo, us limit tak ke raaste disjoint set me jodo, aur har group ka sabse sasta kharcha aur maang ka flag rakho. Bina flag wala group pay karta hai.

## Code likho

Input padho, `depotCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relief-depot-every-village-can-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: do groups merge hone par flag kho dena, jisse bekaar depot ka paisa judta hai.

**Badhti limits ke groups nested hote hain, to sirf sabse chhoti maangein paisa leti hain.**
