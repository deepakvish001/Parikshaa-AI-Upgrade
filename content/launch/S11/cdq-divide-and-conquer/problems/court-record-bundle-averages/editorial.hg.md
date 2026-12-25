## Samasya

**Kam se kam K files ke wo runs gino jinke dono averages P aur Q tak pahunchte hain.**

```text
Input     Output
5 2 4 3   3
5 2
3 4
6 3
1 9
4 4
```

P = 4 aur Q = 3 ghatane ke baad files 1-2 ka sum 0 aur 0 hai, files 1-3 ka 2 aur 0, files 2-3 ka 1 aur 1. Teeno negative nahi, to 3 sahi bundles.

## Samasya samjho

- Bundle padosi files ka run hai.
- Average kam se kam P matlab total kam se kam P guna length.
- Theek P bhi ginta hai.

> **Note:** Do limits aur ek length ka niyam hai, isliye sirf sorting se kaam nahi chalta.

## Hal tak pahuncho

### Example 1: teen files aur ek limit jodi

K = 2, P = 5, Q = 5 aur files (6,6), (4,4), (7,3) lo. 5 ghatao: (1,1), (−1,−1), (2,−2). Prefix sums: (0,0), (1,1), (0,0), (2,−2). Kam se kam 2 door ke pairs: (0,0) se (0,0) theek hai; (0,0) se (2,−2) days par fail; (1,1) se (2,−2) bhi fail. Jawab 1.

**Kyun ye example?** Isme dono sums par exact tie hai, jo ginna zaroori hai.

### Brute force

Har start aur end try karo. 50000 files me ye sau crore se zyada bundles hain.

### Optimal

x ko x − P aur y ko y − Q karo. l+1 se r tak ka bundle tab sahi hai jab A[r] − A[l] aur B[r] − B[l] dono kam se kam 0 hon, aur l ≤ r − K. Yaani prefix points ke pairs ginne hain. Steps ki ek list banao: K se n tak har r ke liye pehle point r − K daalo, phir point r poochho. Ab "l kaafi left me hai" matlab "l sawaal se pehle daala gaya". List ko halves me todo, A par merge karo (barabar A par insert pehle), aur B ko Fenwick tree me gino. Pehle B compress karo.

## Code likho

Input padho, `countBundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-record-bundle-averages-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: khaali prefix chhod dena, ya barabar insert se pehle sawaal rakh kar ties kho dena.

**Average limit wala segment aise do prefix sums ka pair hai jo neeche nahi jaate.**
