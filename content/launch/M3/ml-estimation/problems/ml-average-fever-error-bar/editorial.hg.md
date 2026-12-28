## Samasya

**Har clinic ka average fever do, us average ki error, aur dono taraf z error jitni range.**

```text
Input       Output
1           100.00000000 0.81649658 98.36700684 101.63299316
4 2 2       2.00000000 0.57735027 0.84529946 3.15470054
98.0 1.0
100.0 1.0
102.0 3.0
100.0 3.0
```

Clinic 1 ke fever 98, 100, 102, 100 hain. Ek patient ka spread 1.633 hai, par chaar ka average dugna steady hai: 0.816.

## Samasya samjho

- Rows patients hain aur columns clinics, isliye sab kuch axis 0 par chalta hai.
- Ek patient ka spread aur average ki error do alag cheezein hain.
- `-1` sirf "pata nahi" ka nishaan hai; wo range mein kabhi nahi jaata.

> **Note:** Is error ko standard error kehte hain. Bahut patients hon to z = 1.96 wali range 100 mein se lagbhag 95 baar true average ko dhak leti hai.

## Hal tak pahuncho

### Example 1: teen patients

Fever 99, 100, 104: mean 101 hai aur squared dooriyan 4, 1, 9, kul 14. 2 se divide karke 7, aur 3 patients se 2.333. Uska root, 1.528, error hai.

**Kyun ye example?** Do division hain, pehle n - 1 se aur phir n se, aur inhe milana aasaan galti hai.

### Brute force

Patients ke saare pairs milao. Pair ke squared farq ka mean, uska aadha, variance hai. 50,000 patients par ye dheema hai.

### Optimal

Saare columns ka mean aur spread ek ek pass mein nikalo. n ke root se divide karo aur dono taraf z error rakho. Ek patient wala case kisi bhi division se pehle sambhalo.

## Code likho

Input padho, `error_bars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: `std` ko `ddof=1` ke bina call karna. Kam patients hon to range zyada patli nikalti hai.

**Zyada patients logon ko ek jaisa nahi banate, sirf average ko steady banate hain.**
