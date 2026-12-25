## Samasya

**Kaunse do templates compile karte waqt bhi aur chalte waqt bhi diye aur rows gin lete hain?**

```text
Input    Output
3        21 13 5000050000 1414213
1 1 4    10
2 1 10   4
2 2 14   4
```

Chaar rows mein 1 + 2 + 3 + 4 = 10 diye hote hain. Das diyon se theek 4 rows bharti hain, aur 14 diye paanchvi row se ek kam hain.

## Samasya samjho

- Output ki pehli line un numbers se aati hai jo compiler ko khud nikalne padte hain.
- Usi function ko input se padhi values bhi milti hain.

> **Note:** aam function array size ya template argument nahi de sakta, isliye program compile hi nahi hoga.

## Hal tak pahuncho

### Example 1: bees diye

Poochho ki 20 diyon se kitni rows banti hain. 0 aur ek upar ki seema ke beech search karo. Beech ki value 5 ko 15 diye chahiye, jo fit hai, to 5 rakho aur upar dekho. Beech ki value 6 ko 21 chahiye, jo fit nahi, to neeche dekho. Range 5 par band hoti hai, aur 5 diye bach jaate hain.

**Kyun ye example?** jawab wo aakhri row ginti hai jo abhi fit hai, pehli fail hone wali nahi.

### Brute force

Jab tak diye bachein, 1, phir 2, phir 3 ghatate jao. Likhna aasan hai, par 10^18 diyon ke liye sau crore se zyada steps lagte hain, aur compiler itna lamba constant loop mana kar deta hai.

### Optimal

`constexpr` function mein loop aur local variable ho sakte hain, isliye dono templates aam code hain jisme ek shabd extra hai. Diye `r * (r + 1) / 2` se milte hain. Rows badhne par diye badhte hain, isliye binary search lagbhag 31 steps mein sabse bada fit `r` dhundh leti hai. Saara hisaab `long long` mein hota hai aur ant mein `T` mein badalta hai, taaki `T` `int` ho tab bhi product overflow na ho.

## Code likho

Input padho, `diyasNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log value) per query hai aur extra space O(1) hai.

Aam galti: do `int` row ginti ko multiply karna; 65535 rows ke paas product fit nahi hota.

**`constexpr` matlab compiler ise chala sakta hai, aur jahan constant chahiye wahan zaroor chalata hai.**
